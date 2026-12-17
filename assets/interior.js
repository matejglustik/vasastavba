/* Shared furnished interior, coordinates in metres matching ModernVilla. */
window.VILLA_INTERIOR=(()=>{
 const objects=[]; const palette={linen:[.74,.70,.63],ivory:[.87,.84,.77],oak:[.57,.39,.23],walnut:[.29,.19,.12],stone:[.82,.81,.76],black:[.075,.082,.08],brass:[.62,.45,.25],green:[.18,.32,.16],leaf:[.29,.43,.20],cream:[.92,.88,.79],book:[.34,.40,.37],clay:[.56,.31,.22],screen:[.035,.047,.05],glass:[.50,.65,.66],white:[.93,.92,.88],rug:[.63,.60,.53],light:[1,.79,.51]};
 const add=(shape,x,y,z,w,h,d,m,rot=0)=>objects.push({shape,x,y,z,w,h,d,m,rot});
 const b=(...a)=>add('box',...a), r=(...a)=>add('round',...a), c=(...a)=>add('cylinder',...a), e=(...a)=>add('sphere',...a);
 // Living room: wide low sectional, custom media wall and wool carpet.
 b(2.85,.158,1.10,3.8,.025,3.45,'rug');
 for(let i=0;i<3;i++){let x=2.05+i*.88;r(x,.35,2.50,.86,.27,.87,'linen');r(x,.55,2.46,.83,.16,.76,'ivory');r(x,.79,2.86,.85,.39,.19,'linen');}
 r(1.48,.57,2.50,.22,.46,.91,'linen');r(4.05,.57,2.50,.22,.46,.91,'linen');r(3.82,.36,1.83,.87,.27,1.36,'linen');r(3.82,.56,1.82,.83,.15,1.31,'ivory');
 for(let i=0;i<4;i++){r(1.85+i*.62,.78,2.68,.36,.33,.15,i%2?'clay':'cream',i%2?.13:-.13)}
 c(2.75,.39,1.05,1.08,.075,.79,'oak');c(2.75,.24,1.05,.45,.27,.40,'black');c(3.42,.51,.65,.48,.06,.48,'stone');c(3.42,.33,.65,.16,.32,.16,'brass');
 b(2.62,.45,1.12,.33,.035,.23,'book',.14);b(2.61,.48,1.12,.26,.025,.18,'cream',-.1);c(2.97,.45,.97,.15,.035,.15,'clay');
 for(let i=0;i<33;i++)b(1.22+i*.119,1.16,-1.13,.052,1.98,.042,'oak');
 r(3.0,.38,-.88,3.55,.29,.43,'walnut');for(let i=0;i<4;i++)b(1.68+i*.89,.38,-.65,.012,.22,.015,'black');
 b(3.0,1.29,-1.02,1.77,.99,.065,'black');b(3.0,1.29,-.978,1.70,.92,.016,'screen');b(3.0,.68,-.91,1.05,.075,.12,'black');
 // Side lamp + plant / decorative ceramics.
 c(4.63,.17,2.67,.31,.06,.31,'black');c(4.63,.89,2.67,.035,1.43,.035,'brass');c(4.63,1.65,2.67,.37,.31,.37,'cream');
 function plant(x,z,h=.8){c(x,.14+h*.22,z,h*.43,h*.44,h*.43,'clay');c(x,.14+h*.44,z,h*.38,.025,h*.38,'walnut');for(let i=0;i<8;i++){let t=i*2.399;let a=h*(.12+(i%3)*.035);e(x+Math.cos(t)*a,.14+h*(.68+i%3*.15),z+Math.sin(t)*a,h*.32,h*.48,h*.16,i%2?'green':'leaf',t)}}
 plant(4.78,1.84,1.05);plant(-4.65,.86,.94);
 // Kitchen: tall cabinetry at the back, L-shaped worktop, island, appliances.
 for(let i=0;i<4;i++){let x=-4.61+i*.72;r(x,1.14,-4.43,.70,1.97,.55,i===0?'black':'walnut');b(x+.25,1.24,-4.14,.026,.31,.04,'brass');}
 b(-4.62,1.41,-4.135,.51,.49,.032,'black');b(-4.62,1.36,-4.11,.43,.32,.015,'screen');b(-4.62,1.72,-4.11,.45,.06,.025,'brass');
 for(let i=0;i<4;i++){let z=-3.78+i*.61;r(-4.68,.53,z,.63,.77,.595,'oak');b(-4.35,.72,z,.045,.025,.23,'black');}
 b(-4.67,.955,-2.87,.69,.07,2.51,'stone');b(-4.99,1.24,-2.87,.035,.50,2.51,'stone');
 b(-4.68,.999,-2.54,.50,.012,.58,'black');for(let i=0;i<4;i++)c(-4.81+(i%2)*.24,1.009,-2.71+Math.floor(i/2)*.33,.16,.006,.16,'brass');
 r(-3.17,.54,-2.62,1.13,.77,1.65,'walnut');b(-3.17,.955,-2.62,1.24,.08,1.78,'stone');for(let i=0;i<3;i++)b(-2.591,.56,-3.15+i*.54,.014,.025,.33,'brass');
 b(-3.17,1.001,-2.98,.46,.012,.50,'black');b(-3.17,1.013,-2.98,.37,.014,.41,'screen');c(-3.36,1.15,-3.29,.035,.29,.035,'brass');b(-3.23,1.30,-3.29,.28,.035,.035,'brass');
 c(-3.14,1.035,-2.13,.32,.055,.32,'clay');for(let i=0;i<5;i++)e(-3.14+Math.cos(i*1.26)*.095,1.08,-2.13+Math.sin(i*1.26)*.09,.1,.1,.1,i%2?'green':'clay');
 // Kitchen bar seating.
 for(let i=0;i<2;i++){let z=-3.02+i*.78;c(-2.22,.49,z,.33,.06,.33,'linen');c(-2.22,.30,z,.036,.34,.036,'black');c(-2.22,.19,z,.29,.035,.29,'black');}
 // Dining: six upholstered seats, table settings, pendant lighting.
 r(-3.40,.89,.02,1.73,.075,.87,'oak');for(let x of[-4.04,-2.76])for(let z of[-.29,.33])b(x,.51,z,.065,.69,.065,'black');
 function chair(x,z,rot){r(x,.59,z,.43,.12,.43,'linen',rot);r(x+Math.sin(rot)*.18,.84,z+Math.cos(rot)*.18,.43,.46,.10,'linen',rot);for(let dx of[-.15,.15])for(let dz of[-.15,.15])b(x+dx*Math.cos(rot)+dz*Math.sin(rot),.33,z-dx*Math.sin(rot)+dz*Math.cos(rot),.035,.39,.035,'black');}
 for(let x of[-3.90,-2.90]){chair(x,.70,0);chair(x,-.66,Math.PI)}chair(-4.52,.02,-Math.PI/2);chair(-2.28,.02,Math.PI/2);
 for(let x of[-3.90,-2.90])for(let z of[-.24,.25]){c(x,.943,z,.23,.015,.23,'white');c(x,.955,z,.15,.012,.15,'cream');c(x+.22,.99,z,.075,.09,.075,'glass');}
 c(-3.40,1.05,.02,.16,.22,.16,'clay');for(let i=0;i<5;i++)e(-3.40+Math.cos(i)*.08,1.22,.02+Math.sin(i)*.06,.08,.23,.055,'leaf',i);
 function pendant(x,z){c(x,2.12,z,.018,.22,.018,'black');c(x,1.91,z,.29,.16,.29,'brass');c(x,1.82,z,.22,.025,.22,'light')}
 pendant(-3.91,.02);pendant(-2.89,.02);pendant(-3.17,-2.28);pendant(-3.17,-3.04);
 // Hall: built-in bench, coat wall, round mirror and vase.
 r(3.35,.40,-3.35,1.70,.38,.45,'oak');r(3.35,.62,-3.35,1.65,.10,.41,'linen');for(let i=0;i<14;i++)b(2.55+i*.12,1.32,-3.48,.055,1.39,.035,'walnut');
 b(4.57,1.32,-3.48,.51,.91,.055,'brass');b(4.57,1.32,-3.44,.45,.85,.022,'glass');plant(4.74,-2.91,.61);
 // Recessed lighting and soft ceiling spots.
 for(const [x,z] of [[.5,2.6],[2.5,2.6],[4.5,2.6],[.5,.4],[2.5,.4],[4.5,.4],[-4,.5],[-2,.5],[-4,-2],[-2,-2],[2,-2.4],[4,-2.4]]){c(x,2.105,z,.11,.025,.11,'black');c(x,2.085,z,.075,.012,.075,'light')}
 // Wall art on living partition, frame and abstract inlays.
 b(1.46,1.39,-1.07,.42,.58,.04,'walnut');b(1.46,1.39,-1.04,.37,.53,.015,'cream');b(1.40,1.40,-1.025,.12,.36,.008,'clay',.16);b(1.55,1.27,-1.024,.12,.11,.008,'black');
 // Additional interior textiles, books, textiles and sculptural lighting.
 for(let i=0;i<8;i++){let x=2.29+i*.075;b(x,.61,-.87,.056,.17+(i%3)*.035,.13,i%3===0?'clay':i%3===1?'cream':'book');}
 c(3.88,.62,-.87,.15,.25,.15,'clay');c(3.88,.77,-.87,.09,.07,.09,'clay');
 r(4.09,.59,2.38,.33,.09,.38,'cream');r(4.08,.64,2.38,.32,.045,.36,'rug');
 // Fine vertical folds on curtains at fixed side of living room glazing, not in doorway.
 for(let i=0;i<15;i++){let x=4.64+i*.035;let z=3.36+Math.sin(i*1.35)*.032;b(x,1.14,z,.045,1.96,.07,'cream');}
 b(4.88,2.12,3.32,.66,.035,.075,'black');
 return {objects,palette};
})();
