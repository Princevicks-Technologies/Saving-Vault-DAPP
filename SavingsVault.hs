{-# LANGUAGE DataKinds #-}
{-# LANGUAGE NoImplicitPrelude #-}
{-# LANGUAGE TemplateHaskell #-}
{-# LANGUAGE ScopedTypeVariables #-}
{-# LANGUAGE OverloadedStrings #-}
{-# LANGUAGE TypeApplications #-}
{-# LANGUAGE DeriveAnyClass #-}
{-# LANGUAGE DeriveGeneric #-}

module Main where

import qualified Prelude as P (IO, FilePath, putStrLn, String, (++))
import qualified Data.Text as T
import GHC.Generics (Generic)

import Plutus.V2.Ledger.Api
import Plutus.V2.Ledger.Contexts
import PlutusTx
import PlutusTx.Prelude hiding (Semigroup(..), unless)

import qualified Codec.Serialise as Serialise
import qualified Data.ByteString.Lazy as LBS
import qualified Data.ByteString.Short as SBS
import qualified Data.ByteString as BS

import qualified Cardano.Api as C
import qualified Cardano.Api.Shelley as CS

-------------------------------------------------------------------------------
-- DATUM & REDEEMER
-------------------------------------------------------------------------------

-- A single vault
data Vault = Vault
    { vOwner     :: PubKeyHash
    , vTarget    :: Integer
    , vDeposited :: Integer
    }
    deriving (Generic)

PlutusTx.unstableMakeIsData ''Vault

-- Datum holds multiple vaults
newtype VaultDatum = VaultDatum { vaults :: [Vault] }
PlutusTx.unstableMakeIsData ''VaultDatum

-- Redeemer
data VaultAction = Deposit Vault Integer   -- Deposit into a specific vault by amount
                 | Withdraw Vault         -- Withdraw a specific vault
PlutusTx.unstableMakeIsData ''VaultAction

-------------------------------------------------------------------------------
-- HELPERS
-------------------------------------------------------------------------------

{-# INLINABLE signedBy #-}
signedBy :: PubKeyHash -> ScriptContext -> Bool
signedBy pkh ctx = txSignedBy (scriptContextTxInfo ctx) pkh

{-# INLINABLE getOnlyContinuing #-}
getOnlyContinuing :: ScriptContext -> TxOut
getOnlyContinuing ctx =
    case getContinuingOutputs ctx of
        [o] -> o
        _   -> traceError "expected exactly one continuing output"

{-# INLINABLE updateVault #-}
-- Replace a vault in the list with a new one
updateVault :: Vault -> [Vault] -> [Vault]
updateVault newVault = map (\v -> if vOwner v == vOwner newVault && vTarget v == vTarget newVault then newVault else v)

{-# INLINABLE findVault #-}
-- Find a vault by owner & target
findVault :: Vault -> [Vault] -> Vault
findVault vault vs =
    case filter (\v -> vOwner v == vOwner vault && vTarget v == vTarget vault) vs of
        [v] -> v
        _   -> traceError "vault not found"

-------------------------------------------------------------------------------
-- VALIDATOR
-------------------------------------------------------------------------------

{-# INLINABLE mkVaultValidator #-}
mkVaultValidator :: VaultDatum -> VaultAction -> ScriptContext -> Bool
mkVaultValidator (VaultDatum vs) action ctx =
    case action of
        -------------------------------------------------------------------
        -- DEPOSIT
        -------------------------------------------------------------------
        Deposit vault amount ->
            let
                oldVault = findVault vault vs
                newVault = oldVault { vDeposited = vDeposited oldVault + amount }
            in
                traceIfFalse "deposit must be signed by owner" (signedBy (vOwner oldVault) ctx) &&
                traceIfFalse "must have exactly one continuing output" (length (getContinuingOutputs ctx) == 1) &&
                traceIfFalse "deposited amount must increase" (vDeposited newVault > vDeposited oldVault)

        -------------------------------------------------------------------
        -- WITHDRAW
        -------------------------------------------------------------------
        Withdraw vault ->
            let
                oldVault = findVault vault vs
                deposited = vDeposited oldVault
                target    = vTarget oldVault
            in
                traceIfFalse "owner can withdraw only after reaching target" (deposited >= target) &&
                traceIfFalse "no continuing output expected" (null (getContinuingOutputs ctx)) &&
                traceIfFalse "must be signed by owner" (signedBy (vOwner oldVault) ctx)

-------------------------------------------------------------------------------
-- UNTYPED WRAPPER
-------------------------------------------------------------------------------

{-# INLINABLE mkValidatorUntyped #-}
mkValidatorUntyped :: BuiltinData -> BuiltinData -> BuiltinData -> ()
mkValidatorUntyped d r c =
    if mkVaultValidator (unsafeFromBuiltinData d)
                        (unsafeFromBuiltinData r)
                        (unsafeFromBuiltinData c)
    then ()
    else error ()

validator :: Validator
validator = mkValidatorScript $$(PlutusTx.compile [|| mkValidatorUntyped ||])

-------------------------------------------------------------------------------
-- ADDRESS & CBOR GENERATION
-------------------------------------------------------------------------------

plutusValidatorHash :: Validator -> ValidatorHash
plutusValidatorHash val =
    let bytes    = Serialise.serialise val
        short    = SBS.toShort (LBS.toStrict bytes)
        strictBS = SBS.fromShort short
    in ValidatorHash (toBuiltin strictBS)

plutusScriptAddress :: Address
plutusScriptAddress =
    Address (ScriptCredential (plutusValidatorHash validator)) Nothing

toBech32ScriptAddress :: C.NetworkId -> Validator -> P.String
toBech32ScriptAddress network val =
    let serialised = SBS.toShort . LBS.toStrict $ Serialise.serialise val
        plutusScript :: C.PlutusScript C.PlutusScriptV2
        plutusScript = CS.PlutusScriptSerialised serialised
        scriptHash = C.hashScript (C.PlutusScript C.PlutusScriptV2 plutusScript)
        shelleyAddr :: C.AddressInEra C.BabbageEra
        shelleyAddr =
            C.makeShelleyAddressInEra
                network
                (C.PaymentCredentialByScript scriptHash)
                C.NoStakeAddress
    in T.unpack (C.serialiseAddress shelleyAddr)

-------------------------------------------------------------------------------
-- FILE OUTPUT
-------------------------------------------------------------------------------

writeValidator :: P.FilePath -> Validator -> P.IO ()
writeValidator path val = do
    LBS.writeFile path (Serialise.serialise val)
    P.putStrLn $ "Validator written to: " P.++ path

writeCBOR :: P.FilePath -> Validator -> P.IO ()
writeCBOR path val = do
    let bytes = LBS.toStrict (Serialise.serialise val)
    BS.writeFile path bytes
    P.putStrLn $ "CBOR written to: " P.++ path

-------------------------------------------------------------------------------
-- MAIN
-------------------------------------------------------------------------------

main :: P.IO ()
main = do
    writeValidator "savingsVault.plutus" validator
    writeCBOR "savingsVault.cbor" validator
    P.putStrLn "Savings Vault validator generated successfully."
