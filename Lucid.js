
import {
  Lucid,
  Blockfrost,
  Data
} from "https://unpkg.com/lucid-cardano@0.10.11/web/mod.js";


/* =====================================================
   CONFIGURATION
===================================================== */
const BLOCKFROST_URL = "https://cardano-preprod.blockfrost.io/api/v0";
const BLOCKFROST_KEY = "preprodZ36S2oW9axXhXDnsy9Urwi3cHPstxaG1";
const NETWORK = "Preprod";


/* =====================================================
   PLUTUS SCRIPT (CBOR HEX)
===================================================== */
const SCRIPT = {
  type: "PlutusV2",
  script: "590d1301000032323322323232323232323232323233223233223232323232323232323232323232323232232323223223232533532323253350021533553353300d350012200235003222003102f133573892011f6465706f736974206d757374206265207369676e6564206279206f776e65720002e153355335333573466e1cc8cccd54c04848004c8cd405888ccd405c00c004008d4050005403c88cdc0000a400400290001807800a400405e05c205e266ae71241276d75737420686176652065786163746c79206f6e6520636f6e74696e75696e67206f75747075740002e153355335300f0011302c4988854cd400454ccd4d400888880084c98c80c0cd5ce24914646174756d206d75737420626520696e6c696e6500032232323232153353333333574800a46666ae68cdc39aab9d5005480008cccd55cfa8029281591999aab9f50052502c233335573ea00a4a05a46666aae7cd5d128031299aa99aa99a991999999aba400125030250302503025030235031375c00407c6ae85402484d40c0c094004540b8854cd4c098d5d0a804909a81898010008a8178a81710a99a98131aba15008213503130020011502f1502e2502e03c03b03a0392502a0352502925029250292502903721333573466e24d4004888004d402c8880040d80dc4c98c80d4cd5ce24915696e76616c6964207570646174656420646174756d00037135744a00226ae8940044d55cf280089baa001213263203133573892114646174756d206d75737420626520696e6c696e6500033221303049840bc4cd5ce2491e6465706f736974656420616d6f756e74206d75737420696e6372656173650002e102e102e153355335333573466e20d400c888004d400c8880080b80bc40bc4cd5ce24812d6f776e65722063616e207769746864726177206f6e6c79206166746572207265616368696e67207461726765740002e153355335333355301112001500e22030300f00102f102f13357389211d6e6f20636f6e74696e75696e67206f75747075742065787065637465640002e153353300d350012200235003222003102f1335738921176d757374206265207369676e6564206279206f776e65720002e102e102e3333573466e1cd55cea80224000466442466002006004646464646464646464646464646666ae68cdc39aab9d500c480008cccccccccccc88888888888848cccccccccccc00403403002c02802402001c01801401000c008cd409c0a0d5d0a80619a8138141aba1500b33502702935742a014666aa056eb940a8d5d0a804999aa815bae502a35742a01066a04e0686ae85401cccd540ac0d5d69aba150063232323333573466e1cd55cea801240004664424660020060046464646666ae68cdc39aab9d5002480008cc8848cc00400c008cd40fdd69aba150023040357426ae8940088c98c8110cd5ce02082302109aab9e5001137540026ae854008c8c8c8cccd5cd19b8735573aa004900011991091980080180119a81fbad35742a00460806ae84d5d1280111931902219ab9c041046042135573ca00226ea8004d5d09aba2500223263204033573807a08407c26aae7940044dd50009aba1500533502775c6ae854010ccd540ac0c48004d5d0a801999aa815bae200135742a00460666ae84d5d1280111931901e19ab9c03903e03a135744a00226ae8940044d5d1280089aba25001135744a00226ae8940044d5d1280089aba25001135744a00226ae8940044d55cf280089baa00135742a00860466ae84d5d1280211931901719ab9c02b03002c3333573466e1d40152002212200123333573466e1d40192000212200223263202e3357380560600580566666ae68cdc39aab9d5008480008ccc054dd71aba15008375a6ae85401cdd69aba135744a00e464c6405866ae700a40b80a840b4584d55cf280089baa001135573a6ea80044d5d1280089aab9e500113754002446a004444444444444a66a666aa602424002a0224a66a666ae68cdc780700081881809a8120008a811802108188817899a8031111801980100090009299a9a800911a8011111111111111999a8069281112811128111199aa980909000a80891a80091299aa99a999ab9a3371e6a004440046a008440040660642666ae68cdc39a801110009a80211000819819081909a8130018a812806909a800911a80091111a804111a801111111111111199aa980e09000911a8011111299a9a80c111a803111919a802919a8021299a999ab9a3371e0040020860842a00620844084466a00840844a66a666ae68cdc78010008218210a80188210a99a80190a99a8011099a801119a801119a801119a8011198168010009022919a801102291981680100091102291119a8021022911299a999ab9a3370e00c00609008e2a66a666ae68cdc38028010240238999ab9a3370e00800209008e208e208e20802a66a002420802080266a05600c00a200aa04c014264c6404066ae71241024c6600022133500422533500221003100150113200135502022112225335001135006003221333500900530040023335530071200100500400112350012200112350012200212212330010030023200135501c221122253350011002221330050023335530071200100500400122333573466e3c00800406c06888848ccc00401000c0088ccccccd5d200092805928059280591a8061bad0022500b0191232230023758002640026aa032446666aae7c004940288cd4024c010d5d080118019aba200201a232323333573466e1cd55cea80124000466442466002006004601c6ae854008c014d5d09aba2500223263201833573802a03402c26aae7940044dd50009191919191999ab9a3370e6aae75401120002333322221233330010050040030023232323333573466e1cd55cea80124000466442466002006004602e6ae854008cd403c058d5d09aba2500223263201d33573803403e03626aae7940044dd50009aba150043335500875ca00e6ae85400cc8c8c8cccd5cd19b875001480108c84888c008010d5d09aab9e500323333573466e1d4009200223212223001004375c6ae84d55cf280211999ab9a3370ea00690001091100191931900f99ab9c01c02101d01c01b135573aa00226ea8004d5d0a80119a805bae357426ae8940088c98c8064cd5ce00b00d80b89aba25001135744a00226aae7940044dd5000899aa800bae75a224464460046eac004c8004d5405888c8cccd55cf80112804119a8039991091980080180118031aab9d5002300535573ca00460086ae8800c0604d5d080088910010910911980080200189119191999ab9a3370ea002900011a80398029aba135573ca00646666ae68cdc3a801240044a00e464c6402866ae700440580480444d55cea80089baa0011212230020031122001232323333573466e1d400520062321222230040053007357426aae79400c8cccd5cd19b875002480108c848888c008014c024d5d09aab9e500423333573466e1d400d20022321222230010053007357426aae7940148cccd5cd19b875004480008c848888c00c014dd71aba135573ca00c464c6402466ae7003c05004003c0380344d55cea80089baa001232323333573466e1cd55cea80124000466442466002006004600a6ae854008dd69aba135744a004464c6401c66ae7002c0400304d55cf280089baa0012323333573466e1cd55cea800a400046eb8d5d09aab9e500223263200c33573801201c01426ea80048c8c8c8c8c8cccd5cd19b8750014803084888888800c8cccd5cd19b875002480288488888880108cccd5cd19b875003480208cc8848888888cc004024020dd71aba15005375a6ae84d5d1280291999ab9a3370ea00890031199109111111198010048041bae35742a00e6eb8d5d09aba2500723333573466e1d40152004233221222222233006009008300c35742a0126eb8d5d09aba2500923333573466e1d40192002232122222223007008300d357426aae79402c8cccd5cd19b875007480008c848888888c014020c038d5d09aab9e500c23263201533573802402e02602402202001e01c01a26aae7540104d55cf280189aab9e5002135573ca00226ea80048c8c8c8c8cccd5cd19b875001480088ccc888488ccc00401401000cdd69aba15004375a6ae85400cdd69aba135744a00646666ae68cdc3a80124000464244600400660106ae84d55cf280311931900719ab9c00b01000c00b135573aa00626ae8940044d55cf280089baa001232323333573466e1d400520022321223001003375c6ae84d55cf280191999ab9a3370ea004900011909118010019bae357426aae7940108c98c802ccd5ce00400680480409aab9d50011375400224464646666ae68cdc3a800a40084244400246666ae68cdc3a8012400446424446006008600c6ae84d55cf280211999ab9a3370ea00690001091100111931900619ab9c00900e00a009008135573aa00226ea80048c8cccd5cd19b8750014800880208cccd5cd19b8750024800080208c98c8020cd5ce00280500300289aab9d3754002920103505431002326320033357389211e6578706563746564206f6e6520636f6e74696e75696e67206f75747075740000549848800848800448004448c8c00400488cc00cc008008005" // ⬅️ YOUR FULL CBOR HEX (UNCHANGED)
};


/* =====================================================
   DATUM SCHEMA (WITH DESCRIPTION)
===================================================== */
const VaultDatumSchema = Data.Object({
  vaults: Data.Array(
    Data.Object({
      vOwner: Data.Bytes(),
      vTarget: Data.Integer(),
      vDeposited: Data.Integer(),
      vDescription: Data.Bytes()
    })
  )
});


/* =====================================================
   REDEEMERS
===================================================== */
const depositRedeemer = (vaultIndex, amountAda) =>
  Data.to({
    case: 0,
    fields: [
      BigInt(vaultIndex),
      BigInt(amountAda) * 1_000_000n
    ]
  });


const withdrawRedeemer = (vaultIndex) =>
  Data.to({
    case: 1,
    fields: [BigInt(vaultIndex)]
  });


/* =====================================================
   GLOBAL STATE
===================================================== */
let lucid = null;
let walletAddress = null;
let scriptAddress = null;


/* =====================================================
   INITIALIZATION
===================================================== */
async function init() {
  if (!window.cardano?.lace) {
    throw new Error("Lace wallet not found");
  }


  lucid = await Lucid.new(
    new Blockfrost(BLOCKFROST_URL, BLOCKFROST_KEY),
    NETWORK
  );


  const api = await window.cardano.lace.enable();
  lucid.selectWallet(api);


  walletAddress = await lucid.wallet.address();
  scriptAddress = lucid.utils.validatorToAddress(SCRIPT);


  console.log("✅ Wallet:", walletAddress);
  console.log("✅ Script:", scriptAddress);
}


/* =====================================================
   HELPERS
===================================================== */
function ensureInit() {
  if (!lucid) throw new Error("Wallet not connected");
}


function getConnectedPkh() {
  return lucid.utils.getAddressDetails(walletAddress)
    .paymentCredential.hash;
}


/* =====================================================
   WALLET INFO
===================================================== */
async function getWalletAddress() {
  ensureInit();
  return walletAddress;
}


async function getWalletBalance() {
  ensureInit();
  const utxos = await lucid.wallet.getUtxos();
  const total = utxos.reduce(
    (sum, u) => sum + BigInt(u.assets.lovelace ?? 0n),
    0n
  );
  return Number(total / 1_000_000n);
}


/* =====================================================
   FETCH VAULTS
===================================================== */
async function fetchVaults() {
  ensureInit();


  const utxos = await lucid.utxosAt(scriptAddress);


  return utxos
    .filter(u => u.datum)
    .map(u => {
      const decoded = Data.from(u.datum, VaultDatumSchema);


      decoded.vaults = decoded.vaults.map(v => ({
        ...v,
        description: new TextDecoder().decode(v.vDescription)
      }));


      return {
        utxo: u,
        datum: decoded
      };
    });
}


/* =====================================================
   CREATE VAULT
===================================================== */
async function createVault(targetAda, description) {
  ensureInit();


  const vault = {
    vOwner: getConnectedPkh(),
    vTarget: BigInt(targetAda) * 1_000_000n,
    vDeposited: 0n,
    vDescription: new TextEncoder().encode(description)
  };


  const datum = Data.to({ vaults: [vault] }, VaultDatumSchema);


  const tx = await lucid.newTx()
    .payToContract(scriptAddress, { inline: datum }, { lovelace: 0n })
    .complete();


  const signed = await tx.sign().complete();
  return await signed.submit();
}


/* =====================================================
   DEPOSIT
===================================================== */
async function depositToVault(utxo, vaultIndex, amountAda) {
  ensureInit();


  const deposit = BigInt(amountAda) * 1_000_000n;
  const datum = Data.from(utxo.datum, VaultDatumSchema);
  const vault = datum.vaults[vaultIndex];


  const current = BigInt(utxo.assets.lovelace ?? 0n);
  vault.vDeposited += deposit;


  const newDatum = Data.to(datum, VaultDatumSchema);


  const tx = await lucid.newTx()
    .collectFrom([utxo], depositRedeemer(vaultIndex, amountAda))
    .attachSpendingValidator(SCRIPT)
    .payToContract(
      scriptAddress,
      { inline: newDatum },
      { lovelace: current + deposit }
    )
    .addSignerKey(vault.vOwner)
    .complete();


  const signed = await tx.sign().complete();
  return await signed.submit();
}


/* =====================================================
   WITHDRAW
===================================================== */
async function withdrawFromVault(utxo, vaultIndex) {
  ensureInit();


  const datum = Data.from(utxo.datum, VaultDatumSchema);
  const vault = datum.vaults[vaultIndex];


  const tx = await lucid.newTx()
    .collectFrom([utxo], withdrawRedeemer(vaultIndex))
    .attachSpendingValidator(SCRIPT)
    .payToAddress(walletAddress, {
      lovelace: BigInt(vault.vDeposited)
    })
    .addSignerKey(vault.vOwner)
    .complete();


  const signed = await tx.sign().complete();
  return await signed.submit();
}


/* =====================================================
   EXPORTS
===================================================== */
window.init = init;
window.getWalletAddress = getWalletAddress;
window.getWalletBalance = getWalletBalance;
window.fetchVaults = fetchVaults;
window.createVault = createVault;
window.depositToVault = depositToVault;
window.withdrawFromVault = withdrawFromVault;
