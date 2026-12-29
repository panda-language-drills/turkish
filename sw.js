// Türkçe Practice offline copy, build fc96743. Generated; do not edit.
const CACHE = "tp-fc96743";
const FILES = ["./","apple-touch-icon.png","assets/Inter-C2S99t-D.woff2","assets/anki-IGExrG72.js","assets/index-ClfLqRzB.css","assets/index-jKhl_AUk.js","assets/item-bamboo-Wt3ygtpL.webp","assets/item-bamboo-large-SoAxgezx.webp","assets/item-book-B68TiqCj.webp","assets/item-lamp-BtPLd3a_.webp","assets/item-rug-CndRLPh4.webp","assets/item-sunflower-D0yldgYc.webp","assets/panda-asking-DPf7jvwv.webp","assets/panda-cheering-saTSwJ3Y.webp","assets/panda-comfort-Dtiqb9Um.webp","assets/panda-eating-x1-Og8Jb.webp","assets/panda-grateful-DDwyIUbE.webp","assets/panda-happy-hello-DZZRgY_q.webp","assets/panda-head-BDdT7Wz_.webp","assets/panda-head-sleepy-tdoK5RlP.webp","assets/panda-receiving-OrCCjRMW.webp","assets/panda-sleeping-CW9fkba5.webp","assets/panda-waking-up-IOLrikRC.webp","assets/partners-CnXQywuB.js","assets/register-m8D1FiiE.js","assets/sql-wasm-browser-B-9ndiyM.wasm","assets/sql-wasm-browser-BBY04LvK.js","assets/sql-wasm-browser-e3JmGHoO.js","assets/word-machine-JuNcPFlf.js","favicon-16.png","favicon-32.png","favicon.ico","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","manifest.webmanifest"];
const PICTURES = ["pictures-a-e/Abend-DMFyo3mj.webp","pictures-a-e/Adresse-DZI4bZWh.webp","pictures-a-e/Apfel-DMb9w9en.webp","pictures-a-e/April-BsBzT3ZA.webp","pictures-a-e/Arbeit-CmzlPCFV.webp","pictures-a-e/Arzt-DKYQnjfB.webp","pictures-a-e/Auge-evWfTOGk.webp","pictures-a-e/August-wp2wlhpH.webp","pictures-a-e/Ausweis-BmP7HFIp.webp","pictures-a-e/Auto-ZYCkZJdK.webp","pictures-a-e/Autor-C06Mpk7G.webp","pictures-a-e/Baby-BZv6gH5R.webp","pictures-a-e/Badezimmer-zacdSFJs.webp","pictures-a-e/Bahnhof-DvCdwpla.webp","pictures-a-e/Balkon-B63hZWzG.webp","pictures-a-e/Banane-BCvV-_dy.webp","pictures-a-e/Baum-DaqsvhOF.webp","pictures-a-e/Beruf-DOnbca66.webp","pictures-a-e/Besen-BHRMaN9f.webp","pictures-a-e/Bett-vUMljhG-.webp","pictures-a-e/Bild-DkxrngmL.webp","pictures-a-e/Bleistift-C2JDiVFO.webp","pictures-a-e/Blume-DdCAfFVQ.webp","pictures-a-e/Brief-DvnJTEoi.webp","pictures-a-e/Brille-Dqh9CwAP.webp","pictures-a-e/Brot-CTp93tpE.webp","pictures-a-e/Bruder-B0-tjVYU.webp","pictures-a-e/Buch-C3dzirbS.webp","pictures-a-e/Buero-DreLL1kQ.webp","pictures-a-e/Bus-DmohqkRR.webp","pictures-a-e/Computer-BTn4TJKX.webp","pictures-a-e/Deutschland-B-5OyYQ5.webp","pictures-a-e/Dezember-DLRgf1oY.webp","pictures-a-e/Dienstag-BE_Q4Z3K.webp","pictures-a-e/Ding-ku1Zm2sq.webp","pictures-a-e/Donnerstag-Ci21_2DV.webp","pictures-a-e/Durst-CdPfQo32.webp","pictures-a-e/E-Mail-Adresse-DCYOOPkn.webp","pictures-a-e/Ei-CQyHXeu8.webp","pictures-a-e/Eimer-DlTxRZ7l.webp","pictures-a-e/Eis-B8P2Sgcb.webp","pictures-a-e/acmak-5ee98vUL.webp","pictures-a-e/affedersiniz-CwwDoKPX.webp","pictures-a-e/airport-CCWTlhr4.webp","pictures-a-e/alarm-CB-7t-zV.webp","pictures-a-e/almanca-D_AX7-3l.webp","pictures-a-e/ankaraliyim-DwbbvVQ5.webp","pictures-a-e/anlamak-NC4x4NuD.webp","pictures-a-e/arabaliVapur-DqQIV3gF.webp","pictures-a-e/aramak-B5_hLwPG.webp","pictures-a-e/asci-V4MBgzgu.webp","pictures-a-e/avukat-DSiNp2xv.webp","pictures-a-e/bath-DqaGK1gh.webp","pictures-a-e/bekar-BpmtLFzc.webp","pictures-a-e/ben-BRhSkNWP.webp","pictures-a-e/benimAdim-C0o4azU8.webp","pictures-a-e/beyaz-D3VQwQik.webp","pictures-a-e/bigShip-DwkVO7he.webp","pictures-a-e/binmek-BnhmLBLj.webp","pictures-a-e/bird-CMRdG44Q.webp","pictures-a-e/biz-Bri_jjyN.webp","pictures-a-e/blitz-C7S_pKXi.webp","pictures-a-e/bocek-CO9Zi8hz.webp","pictures-a-e/bu-BAFEUpbj.webp","pictures-a-e/bulmak-C6ukRvYo.webp","pictures-a-e/bunlar-BTHyz37F.webp","pictures-a-e/burada-DPJ6fUEN.webp","pictures-a-e/buyuk-BFqeiglC.webp","pictures-a-e/caliskan-BxC-yo9N.webp","pictures-a-e/cay-7_eGgmQO.webp","pictures-a-e/classroom-DiRmK0rb.webp","pictures-a-e/corba-C0O8cOdc.webp","pictures-a-e/cow-BmeALHLu.webp","pictures-a-e/dakika-IPcs66ef.webp","pictures-a-e/dansEtmek-qyAvrTnn.webp","pictures-a-e/degil-BGCv1aQF.webp","pictures-a-e/dinlemek-BIM35MaM.webp","pictures-a-e/dinlenmek-Ckxl-knB.webp","pictures-a-e/doymak-BQv1qLo3.webp","pictures-a-e/dusunmek-B6v9vuup.webp","pictures-a-e/elephant-BVjpqbeq.webp","pictures-a-e/esek-DMoZR2y6.webp","pictures-a-e/eski-D5ECHqb6.webp","pictures-a-e/evet-BDBHvKQz.webp","pictures-a-e/evli-DaHeMAlV.webp","pictures-f-k/Fahrkarte-BSowed6F.webp","pictures-f-k/Fahrrad-BHnVMybJ.webp","pictures-f-k/Familie-Dwaesl9G.webp","pictures-f-k/Farbe-iD_X2VEN.webp","pictures-f-k/Februar--B3ubkfh.webp","pictures-f-k/Fehler-kcL3-7AR.webp","pictures-f-k/Fenster-D3IDUrWe.webp","pictures-f-k/Ferien-5QlxOoBo.webp","pictures-f-k/Fernseher-D7Ei_RT8.webp","pictures-f-k/Film-CxPbsJDQ.webp","pictures-f-k/Fisch-Cl6eYgLa.webp","pictures-f-k/Flasche-DyBTyyBC.webp","pictures-f-k/Fleisch-CnZnIWnt.webp","pictures-f-k/Flugzeug-BhRrmR9v.webp","pictures-f-k/Formular-C1_jf8KI.webp","pictures-f-k/Foto-BuTHimpl.webp","pictures-f-k/Frau-WZSyk4mv.webp","pictures-f-k/Freitag-BfHJNhPg.webp","pictures-f-k/Freizeit-NW6OC3XM.webp","pictures-f-k/Freund-BIfx79m4.webp","pictures-f-k/Fruehling-B9jClay7.webp","pictures-f-k/Fruehstueck-BDXsU1Bo.webp","pictures-f-k/Fuss-LB_WVqIi.webp","pictures-f-k/Gabel-C1wjsbKk.webp","pictures-f-k/Garten-BTA8_qbX.webp","pictures-f-k/Geburtstag-dKk0y7hu.webp","pictures-f-k/Geld-Dm-sd-yx.webp","pictures-f-k/Gemuese-Rs8I3OwQ.webp","pictures-f-k/Geschenk-BGS8Kl37.webp","pictures-f-k/Geschwister-xmB1y-Vm.webp","pictures-f-k/Gesicht-DmI_cmas.webp","pictures-f-k/Gitarre-CB_jIhpH.webp","pictures-f-k/Glas-r86t5U-f.webp","pictures-f-k/Grammatik-CNtkI5tY.webp","pictures-f-k/Grosseltern-CT4Jbb-M.webp","pictures-f-k/Grossmutter-DtGA7Knq.webp","pictures-f-k/Grossvater-Bc8zurwM.webp","pictures-f-k/Hand-DE7B-VOb.webp","pictures-f-k/Handy-C1x9gucQ.webp","pictures-f-k/Haus-BTExbFVQ.webp","pictures-f-k/Hemd-CIgwFvZy.webp","pictures-f-k/Herbst-bu0wEbAH.webp","pictures-f-k/Himmel-DpETxfdJ.webp","pictures-f-k/Hobby-DWjMoAOM.webp","pictures-f-k/Hose-Y0LsP747.webp","pictures-f-k/Hotel-XbjoVvUy.webp","pictures-f-k/Hund-BpIolRnZ.webp","pictures-f-k/Hunger-uV_DuSfH.webp","pictures-f-k/Jacke-CWDFu_-M.webp","pictures-f-k/Jahr-BoMne3te.webp","pictures-f-k/Jahreszeit-1AKON2a_.webp","pictures-f-k/Januar-BmMCVDJm.webp","pictures-f-k/Joghurt-Dz0vd7Nr.webp","pictures-f-k/Juli-DCXvtbSY.webp","pictures-f-k/Juni-pEf8zlze.webp","pictures-f-k/Kaese-CehkqJIK.webp","pictures-f-k/Kaffee-bPsXtkp1.webp","pictures-f-k/Kalender-_JWIWGz2.webp","pictures-f-k/Kamera-CoQCL7wT.webp","pictures-f-k/Katze-zElXcd53.webp","pictures-f-k/Kind-CRcgfXzN.webp","pictures-f-k/Kino-CzqYFnq0.webp","pictures-f-k/Kleid-Bq1on3yn.webp","pictures-f-k/Koffer-IbbAzBah.webp","pictures-f-k/Kollege-BABVCzwJ.webp","pictures-f-k/Kuchen-Cxd5-CPJ.webp","pictures-f-k/Kueche-1PLANNAA.webp","pictures-f-k/garson-C3dgkQGl.webp","pictures-f-k/gelmek-DB1-II5X.webp","pictures-f-k/gezmek-CinTpXle.webp","pictures-f-k/girmek-DIqbdGOf.webp","pictures-f-k/gitmek-BqlkAvMk.webp","pictures-f-k/gorusuruz-CB-QvboT.webp","pictures-f-k/gostermek-COSzobgP.webp","pictures-f-k/guleGule-Dw1RfRe1.webp","pictures-f-k/hasta-CXcuGQ0P.webp","pictures-f-k/hastane-EnBDlrg1.webp","pictures-f-k/hayir-DZ-SI_8F.webp","pictures-f-k/hazir-BfY3GX9d.webp","pictures-f-k/hemsire-Dzy3dxAk.webp","pictures-f-k/hosBulduk-CjDzqLrG.webp","pictures-f-k/hosGeldin-CBuKHDlG.webp","pictures-f-k/hoscaKal-DtllWJdU.webp","pictures-f-k/icmek-Bf9yfqK_.webp","pictures-f-k/iyiyim-FllXLAuL.webp","pictures-f-k/izlemek-BA1vuHua.webp","pictures-f-k/kahverengi-BBNXnhIX.webp","pictures-f-k/kalkmak-DwFNu0cZ.webp","pictures-f-k/kapatmak-C7hsPViD.webp","pictures-f-k/kirmizi-gzQPkYjz.webp","pictures-f-k/kizgin-mJxynUmC.webp","pictures-f-k/konusmak-BKkWyJEx.webp","pictures-f-k/kosmak-C9csgNfr.webp","pictures-f-k/kucuk-Cq4o3eAr.webp","pictures-l-r/Laden-Df0hHfy2.webp","pictures-l-r/Lampe-DowXOEKi.webp","pictures-l-r/Land-BSgYE8Nx.webp","pictures-l-r/Leben-DQLe81DV.webp","pictures-l-r/Lehrer-BZla5dHU.webp","pictures-l-r/Licht-DeJGq7qR.webp","pictures-l-r/Lied-B8CjuPW9.webp","pictures-l-r/Loeffel-HZcwArWt.webp","pictures-l-r/Maedchen-Dgu53hMt.webp","pictures-l-r/Maerz-pkzkYPsm.webp","pictures-l-r/Mai-CA-71buJ.webp","pictures-l-r/Mann-CrDrqyHu.webp","pictures-l-r/Mensch-D1LyA1Dl.webp","pictures-l-r/Messer-ChHp5Wmg.webp","pictures-l-r/Milch-DVbPtxHg.webp","pictures-l-r/Mittagessen-D31vIVh8.webp","pictures-l-r/Mittwoch-BEpgNUuq.webp","pictures-l-r/Monat-DKL4ZSQ8.webp","pictures-l-r/Montag-CGOtLeU3.webp","pictures-l-r/Morgen-CQWi8MyX.webp","pictures-l-r/Museum-CUWHyi7n.webp","pictures-l-r/Musik-CI1qehta.webp","pictures-l-r/Mutter-CBlFU0bs.webp","pictures-l-r/Nachname-B1t8403g.webp","pictures-l-r/Nacht-D75eyDp6.webp","pictures-l-r/Name-DXbgT0qx.webp","pictures-l-r/Nebel-BsopMQvx.webp","pictures-l-r/November-MF_SMrV_.webp","pictures-l-r/Obst-_jWrHQju.webp","pictures-l-r/Oktober-ainzhuaJ.webp","pictures-l-r/Olive-SEuG_4mA.webp","pictures-l-r/Onkel-BWDUCg5Q.webp","pictures-l-r/Park-DDl4_jhi.webp","pictures-l-r/Party-CAb9n5rk.webp","pictures-l-r/Pass-FJNgfT8j.webp","pictures-l-r/Pause-CucP0sRs.webp","pictures-l-r/Person-9YzpPI18.webp","pictures-l-r/Preis-DN--6cD3.webp","pictures-l-r/Pullover-DbfZ-z3k.webp","pictures-l-r/Rad-Y3Ioo_o5.webp","pictures-l-r/Regen-IbA2nPhK.webp","pictures-l-r/Regenbogen-B-fQJ-gF.webp","pictures-l-r/Reporter-ByLMJEa7.webp","pictures-l-r/Restaurant-B7OkPlM4.webp","pictures-l-r/Ritual-CGgE-hcM.webp","pictures-l-r/Rucksack-BY8rcvcf.webp","pictures-l-r/lutfen-BCkuFtcR.webp","pictures-l-r/mavi-x6VXHAkT.webp","pictures-l-r/memnunOldum-CskUy7Jy.webp","pictures-l-r/merdivenCikmak-B9fxvP41.webp","pictures-l-r/merhaba--nKiJb-F.webp","pictures-l-r/mesgul-sG3s2K60.webp","pictures-l-r/mi-CbzRxSmq.webp","pictures-l-r/mor-D_d5hn9-.webp","pictures-l-r/mouse-DtiK0vXO.webp","pictures-l-r/muhendis-CQxPKGOo.webp","pictures-l-r/mutlu-OBBKpFBn.webp","pictures-l-r/nasilsin-NxFA4qN1.webp","pictures-l-r/o-CCYhN2tk.webp","pictures-l-r/ogrenmek-b4xru-is.webp","pictures-l-r/okumaSalonu-BmdpG6_J.webp","pictures-l-r/okumak-De2MpKMB.webp","pictures-l-r/orada-CMt6L54j.webp","pictures-l-r/oturmak-CZMTi-zo.webp","pictures-l-r/oynamak-CLOCFiEA.webp","pictures-l-r/ozurDilerim-DMQOj9eF.webp","pictures-l-r/pembe-BXZFwvq5.webp","pictures-l-r/polis-T9l2TSH3.webp","pictures-l-r/rabbit-CUOV7GoI.webp","pictures-l-r/ricaEderim-CgBdo7za.webp","pictures-s-z/Saenger-CGBSWOKA.webp","pictures-s-z/Saft-fSblXOad.webp","pictures-s-z/Salat-BwIs72ql.webp","pictures-s-z/Samstag-dNzGckI-.webp","pictures-s-z/Satz-BDuXZDKC.webp","pictures-s-z/Schirm-DVlHFn9o.webp","pictures-s-z/Schluessel-CDcfQIj-.webp","pictures-s-z/Schnee-CKvqaQY9.webp","pictures-s-z/Schrank-ChZI-dR-.webp","pictures-s-z/Schuh-Czf5ccLf.webp","pictures-s-z/Schule-CyNAkfXi.webp","pictures-s-z/Schwester-B6gP2OSi.webp","pictures-s-z/Seite-r7w_doN4.webp","pictures-s-z/September-Pdqm11jF.webp","pictures-s-z/Socke-CkkpQb8t.webp","pictures-s-z/Sofa-CYeZ1lEa.webp","pictures-s-z/Sohn-oAC-edq5.webp","pictures-s-z/Sommer-B2m288Of.webp","pictures-s-z/Sonne-DGdg8Chm.webp","pictures-s-z/Sonntag-DBxYu042.webp","pictures-s-z/Spass-BW4BsfQF.webp","pictures-s-z/Spiel-D_rrECyl.webp","pictures-s-z/Sport-BRDuY-oS.webp","pictures-s-z/Sprache-CbMTw4Mu.webp","pictures-s-z/Stadt-BCCxIgW3.webp","pictures-s-z/Stift-7koR1E9A.webp","pictures-s-z/Strasse-D8rihhqd.webp","pictures-s-z/Student-Cyx34kIc.webp","pictures-s-z/Stuhl-CRJ0AN7A.webp","pictures-s-z/Sturm-CGKeOzz0.webp","pictures-s-z/Supermarkt-Bmm__vfS.webp","pictures-s-z/Tag-DX7KDDmG.webp","pictures-s-z/Tante-Dz43mbfO.webp","pictures-s-z/Tasche-CFNstiRV.webp","pictures-s-z/Tasse-QY0Ay66h.webp","pictures-s-z/Taxi-DUW40jtL.webp","pictures-s-z/Telefonnummer-Cf59AzjP.webp","pictures-s-z/Tier-CTc1vNCT.webp","pictures-s-z/Tisch-CbnRSdbb.webp","pictures-s-z/Tochter-CZ0TnMOP.webp","pictures-s-z/Tuer-nwjk5MqK.webp","pictures-s-z/Tuerkei-B1z7Uqfo.webp","pictures-s-z/Uhr-Dr4n2X2T.webp","pictures-s-z/Universitaet-SAwkcfRG.webp","pictures-s-z/Urlaub-vetA28YL.webp","pictures-s-z/Vater-QV3X5fht.webp","pictures-s-z/Wasser-CVmgIPNE.webp","pictures-s-z/Wetter-B4YkaA1V.webp","pictures-s-z/Wind-BFJMlHbs.webp","pictures-s-z/Winter-Bc1x_DOs.webp","pictures-s-z/Woche-CfkwKyO_.webp","pictures-s-z/Wochenende-CM65d5cW.webp","pictures-s-z/Wohnung-D3jm5mWq.webp","pictures-s-z/Wolke-TnkTfNoM.webp","pictures-s-z/Wort-BwQpUewr.webp","pictures-s-z/Zahn-hhKjSaUq.webp","pictures-s-z/Zeitung-D77yEXCZ.webp","pictures-s-z/Zimmer-BGBXlCGf.webp","pictures-s-z/Zug-Ch2HIA3s.webp","pictures-s-z/sagOl-EDJOGtwW.webp","pictures-s-z/sari-kw0FE_6z.webp","pictures-s-z/sen-ikW4KZ3I.webp","pictures-s-z/sevmek-rV-TGkOG.webp","pictures-s-z/sicak-BVMTas2G.webp","pictures-s-z/siyah-BEbDXutw.webp","pictures-s-z/siz-Dq1WRRqh.webp","pictures-s-z/sofor-d1350Etw.webp","pictures-s-z/soguk--lFRyYvC.webp","pictures-s-z/sormak-B9nkQPpG.webp","pictures-s-z/su-uNNeobjr.webp","pictures-s-z/sunlar-B5VLlexB.webp","pictures-s-z/surada-Dz_VMdis.webp","pictures-s-z/tabak-CZ2AilHz.webp","pictures-s-z/tamam-CWCzlxph.webp","pictures-s-z/telefonEtmek-DmdlbBn_.webp","pictures-s-z/tembel-CK2Vy_-v.webp","pictures-s-z/tesekkurEderim-CdWCNwnp.webp","pictures-s-z/turist-DG33XEJE.webp","pictures-s-z/turkce-DJuvPbUs.webp","pictures-s-z/turuncu-CQIqAmv9.webp","pictures-s-z/uyanmak-BeDdYrvW.webp","pictures-s-z/uyumak-B-ivpxOn.webp","pictures-s-z/uzgun-B0Jcukqu.webp","pictures-s-z/vermek-CkrO9sYE.webp","pictures-s-z/yalniz-CsgiqpdD.webp","pictures-s-z/yardimEtmek-WD1TlS-j.webp","pictures-s-z/yazmak-D2XxiCI-.webp","pictures-s-z/yemekFiil-VUGxR77j.webp","pictures-s-z/yemekYapmak-n2BL8Cuk.webp","pictures-s-z/yeni-BbmFXpuQ.webp","pictures-s-z/yesil-Af3NMsjM.webp","pictures-s-z/yorgun-DES6mbES.webp","pictures-s-z/yuzmek-BOsb4NOQ.webp","pictures-s-z/zengin-DSByfzLC.webp"];
const PICTURE_CACHE = "turkce-pictures";
let wanted;
const isPicture = (url) => (wanted = wanted || new Set(PICTURES.map((f) => new URL(f, self.registration.scope).href))).has(url);
const loadPicture = (req) => fetch(req, { signal: AbortSignal.timeout(30000) });
async function fetchPictures() {
  if (!PICTURES.length && !(await caches.has(PICTURE_CACHE))) return;   // an app without pictures makes no store
  const cache = await caches.open(PICTURE_CACHE);
  const have = new Set();
  for (const { url } of await cache.keys()) {
    if (isPicture(url)) have.add(url);
    else if (url.startsWith(self.registration.scope)) await cache.delete(url);
  }
  const rest = PICTURES.map((f) => new URL(f, self.registration.scope).href).filter((url) => !have.has(url));
  const some = async () => {
    for (let url = rest.shift(); url; url = rest.shift()) {
      try {
        const res = await loadPicture(url);
        if (res.ok) await cache.put(url, res);
      } catch {
        rest.length = 0;
      }
    }
  };
  await Promise.all([some(), some(), some()]);
}
let fetching = null;
self.addEventListener('message', (event) => {
  if (event.data !== 'pictures') return;
  fetching = fetching || fetchPictures().catch(() => {}).then(() => { fetching = null; });
  event.waitUntil(fetching);
});
async function answerPicture(req, event) {
  const cache = await caches.open(PICTURE_CACHE);
  const hit = await cache.match(req.url);
  if (hit) return hit;
  const res = await loadPicture(req);
  if (res.ok) {
    const copy = res.clone();
    event.waitUntil(cache.put(req.url, copy).catch(() => {}));
  }
  return res;
}
const scope = () => self.registration.scope;
const abs = (f) => new URL(f, scope()).href;
const OVER = () => abs('__took-over');

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => Promise.all(FILES.map(async (f) => {
    let res = await fetch(abs(f), { cache: 'reload' });
    if (!res.ok) throw new Error('offline copy: ' + f + ' ' + res.status);
    // A response the host redirected cannot answer a page load; keep a clean copy instead.
    if (res.redirected) res = new Response(res.body, { status: res.status, statusText: res.statusText, headers: res.headers });
    await cache.put(abs(f), res);
  }))).then(() => self.skipWaiting()));
});

async function tidy() {
  const others = (await caches.keys()).filter((k) => k.startsWith('tp-') && k !== CACHE);
  let before = others[0], last = 0;
  for (const k of others) {
    const mark = await caches.match(OVER(), { cacheName: k });
    const at = mark ? Number(await mark.text()) : 0;
    if (at > last) { before = k; last = at; }
  }
  await (await caches.open(CACHE)).put(OVER(), new Response(String(Date.now())));
  await Promise.all(others.filter((k) => k !== before).map((k) => caches.delete(k)));
}
self.addEventListener('activate', (event) => {
  event.waitUntil(tidy().then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;
  if (isPicture(req.url)) { event.respondWith(answerPicture(req, event)); return; }
  if (req.mode === 'navigate') {
    event.respondWith(caches.match(abs('./'), { cacheName: CACHE, ignoreVary: true }).then((hit) => hit || fetch(req)));
    return;
  }
  const how = { ignoreSearch: true, ignoreVary: true };
  event.respondWith(caches.match(req, { cacheName: CACHE, ...how }).then((hit) => hit || caches.match(req, how)).then((hit) => hit || fetch(req)));
});
