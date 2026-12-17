VAŠA STAVBA — kompletný ukážkový web + vlastné CMS

1. Rozbaľ ZIP. Nahraj VŠETKY súbory a priečinky z jeho koreňa do GitHub repozitára, napr. matejglustik/vasa-stavba. Súbor index.html musí byť v koreni.
2. Netlify: Add new project / Import an existing project / GitHub. Vyber repozitár. Branch main, build command prázdny, publish directory . (netlify.toml už pripravený).
3. V Netlify zapni Forms / Enable form detection a znovu nasaď. Dopyty sa zobrazujú v Netlify Forms, notifikácie si nastav samostatne. Pred použitím doplň reálne údaje a pravidlá ochrany súkromia.
4. Otvor URL webu/admin/ . Ide o vlastné CMS (bez Netlify Identity a bez Decap CMS), nie o heslovú ochranu verejného obsahu. Úpravy repozitára vyžadujú platný GitHub token.
5. GitHub Settings > Developer settings > Personal access tokens > Fine-grained tokens. Vytvor token len pre vybraný repozitár a oprávnenie Contents: Read and write; nastav krátku platnosť. V CMS zadaj vlastník/názov, branch main a token. Klikni Načítať z GitHubu, uprav obsah, Publikovať. Token sa neposiela do žiadnej služby okrem GitHub API a neukladá sa. Netlify zmeny automaticky znovu nasadí, pokiaľ je zapnuté kontinuálne nasadzovanie.
6. Bez tokenu môžeš upraviť texty a stiahnuť site.json; ručne ho nahraď v content/site.json. Nové súbory obrázkov sa ukladajú pri publikovaní cez GitHub.
7. 3D scéna skúša Three.js z CDN, pri nedostupnosti použije vlastný WebGL renderer. ?renderer=native vynúti lokálny renderer. Ak WebGL nie je dostupné, zobrazí sa označená ilustračná vizualizácia a zvyšok stránky ostane dostupný. Použité modely vychádzajú z dodaných Blender súborov; ľudia a vozidlá sú jednoduchšie, výstavba je schematická. Grafická kvalita UE5 nie je garantovaná. Obrázky projektov a záložný poster sú AI vizualizácie, nie reálne realizácie.
8. Pred komerčným publikovaním over licencie dodaných Blender modelov a prípadnú požiadavku uviesť autorov. Doplň reálne firemné údaje, ceny, pozície, fotografie a informácie o ochrane údajov.

Súbory: index.html, assets/site.css, assets/app.js, assets/models.js, assets/images/, content/site.json, admin/index.html, admin/admin.css, admin/admin.js, netlify.toml, dakujeme.html.

LUXE EDITION – aktualizácia
-------------------------
Nový moderný vzhľad webu, svetlá interiérová sekcia a podrobnejšia
prehliadka prízemia. assets/interior.js definuje viac než 280
samostatných častí nábytku a dekorácií; súčasťou oboch 3D rendererov.
V CMS /admin/ je nová sekcia Interiérová prehliadka – názvy, popisy,
tlačidlá a zapnutie/vypnutie zariadenia. Celková animácia má 62 s
(naďalej upraviteľné). Pôvodný 3D model vily, stromov a trávy zachovaný.
Tlačidlá obývačka/kuchyňa/jedáleň preskočia na záber príslušnej miestnosti.
Použitý je modelovaný nábytok, nie fotorealistický render; prehliadka
poschodia nie je súčasťou tejto verzie. Pri výpadku CDN sa použije
vlastný jednoduchší WebGL renderer; bez WebGL zostane použiteľný web
s označeným ilustračným obrázkom. WebGL nebolo možné vizuálne otestovať
v testovacom prehliadači; výsledok over po nasadení v Chrome/Edge a mobile.
Na komerčné použitie over licencie dodaných Blender modelov a prípadne
uveď autorov podľa licencií. Zástupné kontakty a ceny nahraď reálnymi.
