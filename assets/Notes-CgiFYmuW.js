import{t as e}from"./DrugProfiles-cSzDAlTV.js";import{l as t,m as n,o as r,u}from"./index-DA1aI57D.js";import{i,r as o}from"./react-BtCk81HO.js";import{t as s}from"./Flow-BLwHbXjr.js";import c from"./PharmacyPhotos-B9S4b_Sw.js";var l={name:`bookmark-check`,size:24,node:[[`path`,{d:`M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z`,key:`oz39mx`}],[`path`,{d:`m9 10 2 2 4-4`,key:`1gnqz4`}]]};l.node;var a=n(l),d={name:`layers`,size:24,node:[[`path`,{d:`M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`,key:`zw3jo`}],[`path`,{d:`M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`,key:`1wduqc`}],[`path`,{d:`M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`,key:`kqbvx6`}]],aliases:[`layers-3`]};d.node;var f=n(d),p={name:`route`,size:24,node:[[`path`,{d:`M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15`,key:`1f0jh4`}],[`circle`,{cx:`18`,cy:`19`,r:`3`,key:`1xt0gg`}],[`circle`,{cx:`6`,cy:`5`,r:`3`,key:`151irh`}]]};p.node;var m=n(p),h=o(),g=`var(--mint)`,_=`var(--text)`;function v({title:e,caption:t,children:n}){return h.jsxs(`figure`,{style:{margin:`1em auto`,maxWidth:560},children:[h.jsx(`strong`,{children:e}),h.jsx(`svg`,{role:`img`,"aria-label":e+`. `+t,viewBox:`0 0 340 180`,style:{display:`block`,width:`100%`,height:`auto`,maxWidth:520,margin:`10px auto`,fontSize:13,fill:_,fontWeight:600},children:n}),h.jsx(`figcaption`,{style:{lineHeight:1.6},children:t})]})}function y({fn:e,dashed:t=!1}){let n=Array.from({length:121},(t,n)=>[46+2.3*n,138-108*e(n/120)].join(`,`));return h.jsx(`polyline`,{points:n.join(` `),stroke:t?_:g,fill:`none`,strokeWidth:3,strokeDasharray:t?`6 4`:void 0})}function b({topic:e}){switch(e){case`essential`:return h.jsx(v,{title:`How large is the benefit?`,caption:`Each dot represents one person. Filled circles show events over one year. A reduction from four to three events per 100 people is a 25% relative reduction and a 1 percentage point absolute reduction.`,children:[4,3].map((e,t)=>h.jsxs(`g`,{transform:`translate(${22+168*t} 18)`,children:[h.jsxs(`text`,{x:63,textAnchor:`middle`,children:[t?`Treated`:`Control`,` · `,e,`/100`]}),Array.from({length:100},(t,n)=>h.jsx(`circle`,{cx:n%10*14,cy:18+Math.floor(n/10)*14,r:n<e?5.7:4.4,fill:n<e?g:`none`,stroke:n<e?g:_,opacity:n<e?1:.38},n))]},e))});case`prescribing`:return h.jsxs(v,{title:`Read an oral syringe`,caption:`Practice calculation for a fictional medicine. A strength of 100 mg per 5 mL gives 20 mg per mL. For 60 mg, align the front edge of the plunger with the 3 mL mark.`,children:[h.jsx(`rect`,{x:`38`,y:`58`,width:`232`,height:`62`,rx:`3`,fill:`none`,stroke:_,strokeWidth:2}),h.jsx(`path`,{d:`M38 78H14V100H38 M270 49V129 M184 89H322 M322 66V112`,fill:`none`,stroke:_,strokeWidth:4}),h.jsx(`rect`,{x:`39`,y:`59`,width:`137`,height:`60`,fill:g,opacity:`.22`}),h.jsx(`rect`,{x:`176`,y:`58`,width:`10`,height:`62`,fill:g}),Array.from({length:26},(e,t)=>h.jsxs(`g`,{transform:`translate(${38+t*9.2} 120)`,children:[h.jsx(`path`,{d:t%5?`M0 0V-8`:`M0 0V-18`,stroke:_}),t%5==0&&h.jsx(`text`,{y:20,textAnchor:`middle`,children:t/5})]},t)),h.jsx(`text`,{x:`176`,y:`23`,textAnchor:`middle`,fill:g,children:`60 mg = 3 mL`}),h.jsx(`path`,{d:`M176 30V51 M171 45L176 51L181 45`,fill:`none`,stroke:g,strokeWidth:`2`}),h.jsx(`text`,{x:`287`,y:`140`,children:`mL`})]});case`disposition`:return h.jsxs(v,{title:`First-order elimination`,caption:`The same fraction disappears in each half-life. Starting with 100 mg, the next three half-lives leave 50, 25 and 12.5 mg. The amount removed per interval keeps falling.`,children:[h.jsx(`path`,{d:`M46 24V138H327`,fill:`none`,stroke:_}),h.jsx(`text`,{x:`46`,y:`15`,children:`Amount remaining (mg)`}),h.jsx(y,{fn:e=>2**(-3*e)}),[100,50,25,12.5].map((e,t)=>h.jsxs(`g`,{transform:`translate(${46+92*t} 138)`,children:[h.jsx(`path`,{d:`M0 0V${-1.08*e}h${-92*t}`,stroke:_,opacity:`.4`,fill:`none`,strokeDasharray:`3 3`}),h.jsx(`text`,{y:`17`,textAnchor:`middle`,children:t}),h.jsx(`circle`,{cy:-1.08*e,r:`4`,fill:g}),h.jsx(`text`,{x:-92*t-8,y:4-1.08*e,textAnchor:`end`,children:e})]},t)),h.jsx(`text`,{x:`184`,y:`176`,textAnchor:`middle`,children:`Half-lives elapsed`})]});case`metabolism`:return h.jsx(v,{title:`Two fates of paracetamol`,caption:`Most paracetamol is conjugated directly at therapeutic exposure. A smaller fraction forms reactive NAPQI. Glutathione normally neutralises it, but depletion leaves liver proteins vulnerable to injury.`,children:h.jsxs(`g`,{textAnchor:`middle`,children:[h.jsx(`rect`,{x:`104`,y:`2`,width:`132`,height:`30`,rx:`9`,fill:g,opacity:`.14`}),h.jsx(`text`,{x:`170`,y:`22`,children:`Paracetamol`}),h.jsx(`path`,{d:`M170 32V44H82V61 M77 56L82 61L87 56 M170 44H253V61 M248 56L253 61L258 56`,fill:`none`,stroke:_,strokeWidth:`1.5`}),h.jsx(`text`,{x:`82`,y:`80`,fill:g,children:`Major route`}),h.jsx(`text`,{x:`253`,y:`80`,fill:g,children:`Minor route`}),h.jsx(`text`,{x:`82`,y:`102`,children:`Conjugation`}),h.jsx(`text`,{x:`253`,y:`102`,children:`CYP oxidation`}),[82,253].map(e=>h.jsx(`path`,{transform:`translate(${e} 110)`,d:`M0 0V16 M-5 11L0 16L5 11`,stroke:_,strokeWidth:`1.5`,fill:`none`},e)),h.jsx(`text`,{x:`82`,y:`145`,children:`Glucuronide and`}),h.jsx(`text`,{x:`82`,y:`163`,children:`sulfate conjugates`}),h.jsx(`text`,{x:`253`,y:`145`,children:`NAPQI`}),h.jsx(`text`,{x:`253`,y:`163`,children:`(reactive metabolite)`})]})});case`response`:return h.jsxs(v,{title:`Reversible competitive antagonism`,caption:`The dashed curve shows the agonist with a competitive antagonist. More agonist is needed to reach 50% response, but the maximum remains attainable. The rightward shift indicates reduced apparent potency.`,children:[h.jsx(`path`,{d:`M46 23V138H327`,fill:`none`,stroke:_}),h.jsx(`text`,{x:`46`,y:`15`,children:`Response (%)`}),h.jsx(`text`,{x:`38`,y:`34`,textAnchor:`end`,children:`100`}),h.jsx(`text`,{x:`38`,y:`88`,textAnchor:`end`,children:`50`}),h.jsx(`path`,{d:`M46 84H220V138 M146 84V138 M46 30H322`,stroke:_,opacity:`.45`,fill:`none`,strokeDasharray:`3 4`}),h.jsx(y,{fn:e=>1/(1+Math.exp(16*(100/276-e)))}),h.jsx(y,{fn:e=>1/(1+Math.exp(16*(174/276-e))),dashed:!0}),h.jsx(`path`,{d:`M155 84H211 M205 78L211 84L205 90`,stroke:g,strokeWidth:`2`,fill:`none`}),h.jsx(`text`,{x:`184`,y:`162`,textAnchor:`middle`,children:`Log agonist concentration`})]});default:return null}}var x=`var(--mint)`,S=`var(--muted)`,C={nsaids:[function(){return h.jsxs(h.Fragment,{children:[h.jsx(`text`,{x:`160`,y:`18`,children:`Arachidonic acid`}),h.jsx(`path`,{d:`M160 25v37M155 57l5 5 5-5M160 87v12H80v16m160 0V99h-80M75 110l5 5 5-5m150 0 5 5 5-5`,stroke:S,fill:`none`}),h.jsx(`text`,{x:`138`,y:`47`,textAnchor:`end`,children:`COX`}),h.jsx(`path`,{d:`M150 39v10m0-5h33`,stroke:x,strokeWidth:`3`}),h.jsx(`text`,{x:`191`,y:`48`,fill:x,textAnchor:`start`,children:`Aspirin`}),h.jsx(`text`,{x:`160`,y:`81`,children:`Prostaglandin H₂`}),h.jsxs(`g`,{fill:x,children:[h.jsx(`text`,{x:`80`,y:`134`,children:`PGE₂`}),h.jsx(`text`,{x:`240`,y:`134`,children:`Thromboxane A₂`})]}),h.jsx(`text`,{x:`80`,y:`156`,children:`Pain sensitivity`}),h.jsx(`text`,{x:`240`,y:`156`,children:`Platelet clumping`})]})},`Aspirin inhibits COX before the prostaglandin and thromboxane pathways diverge`,`Aspirin acts upstream of two different responses. Less PGE₂ reduces pain sensitisation, while less platelet thromboxane A₂ reduces aggregation.`],blockade:[function(){return h.jsx(h.Fragment,{children:[[26,26,26,26],[46,32,21,12]].map((e,t)=>h.jsxs(`g`,{transform:`translate(0 ${t*80})`,children:[h.jsx(`text`,{x:`14`,y:`23`,textAnchor:`start`,children:t?`Competitive block`:`Phase I block`}),h.jsx(`path`,{d:`M15 71H305`,stroke:S}),e.map((e,t)=>h.jsx(`path`,{d:`M${50+t*70} 71 q6 0 9 -${e} q4 ${e} 19 ${e}`,stroke:x,strokeWidth:`3`,fill:`none`},t)),h.jsx(`text`,{x:`304`,y:`23`,textAnchor:`end`,fill:x,children:t?`Fade`:`Equal twitches`})]},t))})},`Train-of-four response with and without fade`,`Each peak represents a muscle twitch after one of four equal stimuli. Phase I succinylcholine block typically depresses all four equally. Competitive block progressively reduces twitch height.`],antifungals:[function(){return h.jsxs(h.Fragment,{children:[h.jsx(`circle`,{cx:`78`,cy:`86`,r:`64`,fill:`none`,stroke:S,strokeWidth:`11`,strokeDasharray:`8 2`}),h.jsx(`circle`,{cx:`78`,cy:`86`,r:`51`,fill:x,fillOpacity:`.07`,stroke:x,strokeWidth:`5`}),h.jsx(`circle`,{cx:`73`,cy:`91`,r:`23`,fill:S,fillOpacity:`.2`,stroke:S}),h.jsx(`path`,{d:`M58 88q9-16 15 0t15 0M58 94q9 16 15 0t15 0`,fill:`none`,stroke:x,strokeWidth:`2`}),h.jsx(`path`,{d:`M109 30h47M129 82h27M87 106l31 31h38`,fill:`none`,stroke:`var(--text)`}),h.jsxs(`g`,{textAnchor:`start`,children:[h.jsx(`text`,{x:`164`,y:`28`,children:`Glucan wall`}),h.jsx(`text`,{x:`164`,y:`46`,fill:x,children:`Caspofungin`}),h.jsx(`text`,{x:`164`,y:`80`,children:`Membrane sterol`}),h.jsx(`text`,{x:`164`,y:`98`,fill:x,children:`Amphotericin B`}),h.jsx(`text`,{x:`164`,y:`135`,children:`DNA / RNA`}),h.jsx(`text`,{x:`164`,y:`153`,fill:x,children:`Flucytosine`})]})]})},`Fungal cell wall, membrane and nucleic acid targets`,`Locate each target from the outside in. Caspofungin impairs wall synthesis, amphotericin B binds membrane ergosterol and activated flucytosine disrupts nucleic acid synthesis.`],cholinergic:[function(){return h.jsxs(h.Fragment,{children:[h.jsx(`path`,{d:`M48 6v17C-7 60 20 72 69 72s76-12 21-49V6M9 145h35v-16h10v16h37v-16h10v16h32`,stroke:S,strokeWidth:`3`,fill:`none`}),h.jsx(`circle`,{cx:`69`,cy:`50`,r:`16`,fill:`none`,stroke:x}),[[64,45],[76,50],[64,56],[48,87],[80,82],[68,103],[96,120],[50,121]].map(([e,t])=>h.jsx(`circle`,{cx:e,cy:t,r:`4`,fill:x},e)),h.jsx(`path`,{d:`M86 49h58M86 82h58M102 136h42`,stroke:S}),h.jsxs(`g`,{textAnchor:`start`,children:[h.jsx(`text`,{x:`152`,y:`52`,children:`Storage vesicle`}),h.jsx(`text`,{x:`152`,y:`86`,fill:x,children:`Acetylcholine`}),h.jsx(`text`,{x:`152`,y:`140`,children:`Muscle receptor`})]}),h.jsx(`text`,{x:`69`,y:`167`,children:`Muscle fibre`})]})},`Acetylcholine release from a nerve ending onto a muscle fibre`,`At the motor end plate, a nerve releases acetylcholine from vesicles. It crosses the gap and activates muscle nicotinic receptors (Nm). Acetylcholinesterase rapidly ends the signal.`]};function w({topic:e}){if(!Object.hasOwn(C,e))return null;let[t,n,r]=C[e];return h.jsxs(`figure`,{style:{margin:`1rem 0`,breakInside:`avoid`},children:[h.jsx(`svg`,{viewBox:`0 0 320 175`,role:`img`,"aria-label":n,fill:`var(--text)`,fontSize:`14`,fontWeight:`650`,textAnchor:`middle`,style:{display:`block`,width:`100%`,height:`auto`,maxWidth:480,margin:`0 auto 12px`},children:h.jsx(t,{})}),h.jsx(`figcaption`,{style:{maxWidth:`65ch`,margin:`.75rem auto 0`,color:S,lineHeight:1.6},children:r})]})}var T=`var(--mint)`,E=`var(--muted)`,D={antidepressants:[function(){return h.jsxs(h.Fragment,{children:[h.jsx(`path`,{d:`M12 8H328V31Q328 57 302 57H38Q12 57 12 31Z`,fill:T,fillOpacity:`.1`,stroke:T}),h.jsx(`text`,{x:`170`,y:`32`,children:`Presynaptic terminal`}),h.jsx(`path`,{d:`M12 168V155Q12 142 25 142H315Q328 142 328 155V168Z`,fill:E,fillOpacity:`.14`}),h.jsx(`path`,{d:`M54 56V78L48 72M54 78L60 72`,stroke:T,strokeWidth:`2`,fill:`none`}),[42,78,114,150].map((e,t)=>h.jsxs(`g`,{children:[h.jsx(`circle`,{cx:e,cy:96+t%2*14,r:`4.5`,fill:T}),h.jsx(`path`,{d:`M${e-9} 132q9 20 18 0`,fill:`none`,stroke:E,strokeWidth:`5`})]},e)),h.jsx(`text`,{x:`122`,y:`78`,children:`Serotonin`}),h.jsx(`path`,{d:`M234 43V72M258 43V72`,stroke:T,strokeWidth:`11`,strokeLinecap:`round`}),h.jsx(`text`,{x:`294`,y:`52`,children:`SERT`}),h.jsx(`path`,{d:`M246 117V84M240 90L246 84L252 90`,fill:`none`,stroke:E,strokeDasharray:`4 2`,strokeWidth:`2`}),h.jsx(`rect`,{x:`222`,y:`67`,width:`48`,height:`10`,rx:`5`,fill:`var(--text)`}),h.jsx(`text`,{x:`294`,y:`77`,children:`SSRI`}),h.jsx(`text`,{x:`246`,y:`134`,children:`Uptake ↓`}),h.jsx(`text`,{x:`170`,y:`162`,children:`Receiving cell`})]})},`Serotonin reuptake blockade`,`An SSRI blocks the serotonin transporter (SERT) on the releasing terminal. Serotonin remains available in the cleft for longer, although mood improvement takes time.`],local:[function(){return h.jsxs(h.Fragment,{children:[h.jsx(`text`,{x:`85`,y:`22`,children:`Outside the axon`}),h.jsx(`text`,{x:`245`,y:`22`,children:`Na⁺`}),h.jsx(`path`,{d:`M8 57H332M8 94H332`,stroke:E,strokeWidth:`3`}),h.jsx(`rect`,{x:`8`,y:`59`,width:`324`,height:`33`,fill:E,fillOpacity:`.13`}),h.jsx(`text`,{x:`145`,y:`81`,children:`Membrane`}),h.jsx(`circle`,{cx:`54`,cy:`40`,r:`11`,fill:T,fillOpacity:`.2`}),h.jsx(`text`,{x:`54`,y:`45`,children:`B`}),h.jsx(`path`,{d:`M54 52V114Q54 132 73 132H104L97 126M104 132L97 138M155 132H210Q245 132 245 105`,fill:`none`,stroke:T,strokeWidth:`2`}),h.jsx(`text`,{x:`130`,y:`137`,fill:T,children:`BH⁺`}),h.jsx(`text`,{x:`130`,y:`163`,children:`Inside the axon`}),h.jsx(`rect`,{x:`204`,y:`46`,width:`26`,height:`61`,rx:`9`,fill:T}),h.jsx(`rect`,{x:`260`,y:`46`,width:`26`,height:`61`,rx:`9`,fill:T}),h.jsx(`path`,{d:`M245 29V70L238 63M245 70L252 63`,stroke:E,strokeWidth:`2.5`,fill:`none`}),h.jsx(`rect`,{x:`221`,y:`78`,width:`48`,height:`25`,rx:`10`,fill:`var(--side)`,stroke:T,strokeWidth:`2`}),h.jsx(`text`,{x:`245`,y:`96`,children:`BH⁺`})]})},`Local anaesthetic access to a sodium channel`,`The uncharged base (B) diffuses through the axonal membrane. Its protonated form (BH⁺) binds inside the sodium channel and limits the inward current needed for an impulse.`],adjuncts:[function(){return h.jsxs(h.Fragment,{children:[h.jsx(`rect`,{x:`29`,y:`58`,width:`301`,height:`56`,rx:`4`,fill:T,fillOpacity:`.12`}),h.jsx(`path`,{d:`M29 58H330M29 114H330`,stroke:E,strokeDasharray:`4 4`}),h.jsx(`path`,{d:`M29 12V146H330`,stroke:E,strokeWidth:`1.5`,fill:`none`}),h.jsx(`text`,{transform:`translate(17 80) rotate(-90)`,children:`Drug effect`}),h.jsx(`path`,{d:`M32 140C55 140 49 26 88 26S171 140 204 140S230 79 262 79S297 98 328 117`,stroke:T,strokeWidth:`3`,fill:`none`}),h.jsx(`circle`,{cx:`88`,cy:`26`,r:`5`,fill:T}),h.jsx(`text`,{x:`121`,y:`22`,textAnchor:`start`,children:`Peak dyskinesia`}),h.jsx(`text`,{x:`121`,y:`86`,fill:T,children:`Useful range`}),h.jsx(`text`,{x:`213`,y:`129`,children:`Off`}),h.jsx(`text`,{x:`178`,y:`165`,children:`Time after dosing →`})]})},`Levodopa response across two illustrative doses`,`A high peak can produce involuntary movements. As the effect falls below the useful range, stiffness returns. The second peak illustrates a smoother response within the target range.`],status:[function(){return h.jsxs(h.Fragment,{children:[h.jsx(`circle`,{cx:`78`,cy:`85`,r:`64`,fill:T,fillOpacity:`.08`,stroke:T,strokeWidth:`3`}),Array.from({length:10},(e,t)=>h.jsx(`path`,{d:`M78 26V34`,stroke:T,strokeWidth:`2`,transform:`rotate(${t*36} 78 85)`},t)),h.jsx(`text`,{x:`78`,y:`87`,fontSize:`34`,fill:T,children:`5`}),h.jsx(`text`,{x:`78`,y:`107`,children:`minutes`}),h.jsxs(`g`,{textAnchor:`start`,children:[h.jsx(`text`,{x:`161`,y:`38`,children:`Convulsions persist`}),h.jsx(`text`,{x:`161`,y:`61`,fill:E,children:`or recur without`}),h.jsx(`text`,{x:`161`,y:`82`,fill:E,children:`recovery`}),h.jsx(`path`,{d:`M161 98H324`,stroke:E,strokeDasharray:`4 4`}),h.jsx(`text`,{x:`161`,y:`122`,fill:T,children:`Emergency care`}),h.jsx(`text`,{x:`161`,y:`143`,children:`Benzodiazepine`})]})]})},`Convulsive status emergency threshold`,`Start timing and protect the person immediately. Continuous convulsions for five minutes or repeated seizures without recovery require emergency treatment. Follow the prescribed rescue plan and call for emergency help.`]};function O({topic:e}){if(!Object.hasOwn(D,e))return null;let[t,n,r]=D[e];return h.jsxs(`figure`,{style:{margin:`1rem 0`,breakInside:`avoid`},children:[h.jsx(`svg`,{viewBox:`0 0 340 174`,role:`img`,"aria-label":n,style:{display:`block`,width:`100%`,height:`auto`,maxWidth:480,margin:`0 auto`,fill:`var(--text)`,fontSize:15,fontWeight:700,textAnchor:`middle`},children:h.jsx(t,{})}),h.jsx(`figcaption`,{style:{maxWidth:`65ch`,margin:`.75rem auto 0`,color:E,lineHeight:1.6},children:r})]})}var k=i(),A=[[`Wall`,`Penicillin`,`Inhibits the enzymes that cross-link strands of peptidoglycan. Growing cells lose mechanical support and can rupture.`],[`Membrane`,`Daptomycin`,`Disrupts membrane function in susceptible Gram-positive bacteria. Loss of the electrical gradient interferes with essential cell processes.`],[`Ribosome`,`Doxycycline`,`Binds the small (30S) subunit. Aminoacyl-tRNA cannot enter the A site, so the next amino acid cannot join the peptide.`],[`DNA`,`Ciprofloxacin`,`Traps DNA gyrase or topoisomerase IV on cut DNA. Broken strands accumulate and chromosome replication is disrupted.`],[`Folate`,`Trimethoprim`,`Inhibits bacterial dihydrofolate reductase. The cell loses the reduced folate needed to make thymidylate and purines.`]];function j(){let[e,t]=k.useState(0),[n,r,u]=A[e],i=t=>t===e?`var(--tone)`:`var(--muted)`;return h.jsxs(`figure`,{className:`target-map`,children:[h.jsx(`figcaption`,{children:`Where does the drug act?`}),h.jsxs(`div`,{className:`target-layout`,children:[h.jsxs(`svg`,{viewBox:`0 0 340 220`,role:`img`,"aria-label":`Bacterial cell highlighting `+n,children:[h.jsxs(`g`,{fill:`none`,strokeWidth:`2`,children:[h.jsx(`rect`,{x:`23`,y:`54`,width:`294`,height:`136`,rx:`68`,stroke:i(0),strokeWidth:`8`}),h.jsx(`rect`,{x:`34`,y:`65`,width:`272`,height:`114`,rx:`57`,stroke:i(1),strokeWidth:`4`}),h.jsx(`g`,{stroke:i(3),strokeWidth:`3`,children:h.jsx(`path`,{d:`M128 117 C97 55 222 97 189 135 S115 160 136 116 S209 78 186 142 S98 123 146 98 S223 141 169 155 S116 88 167 115 S169 155 148 138`})}),h.jsx(`g`,{fill:i(2),children:[[76,104],[99,135],[224,98]].map(([e,t])=>h.jsxs(`g`,{transform:`translate(${e} ${t}) rotate(-25)`,children:[h.jsx(`ellipse`,{rx:`12`,ry:`8`}),h.jsx(`ellipse`,{cy:`13`,rx:`10`,ry:`4`})]},e))}),h.jsxs(`g`,{stroke:i(4),children:[h.jsx(`path`,{d:`M214 145 h16 l-5 -5 m5 5 -5 5 M246 145 h16 l-5 -5 m5 5 -5 5`}),[207,239,271].map(e=>h.jsx(`circle`,{cx:e,cy:`145`,r:`5`},e))]})]}),[[55,30,55,62],[168,30,169,65],[288,30,228,92],[141,215,152,152],[248,215,239,151]].map(([e,t,n,r],u)=>h.jsxs(`g`,{fill:i(u),children:[h.jsx(`text`,{x:e,y:t,textAnchor:`middle`,fontSize:`14`,fontWeight:`750`,children:A[u][0]}),h.jsx(`path`,{stroke:i(u),d:`M${e} ${t<100?t+5:t-15} L${n} ${r}`})]},u))]}),h.jsxs(`div`,{children:[h.jsx(`div`,{className:`target-buttons`,role:`group`,"aria-label":`Explore a bacterial target`,children:A.map(([n],r)=>h.jsx(`button`,{className:`control`,"aria-pressed":e===r,onClick:()=>t(r),children:n},n))}),h.jsxs(`div`,{"aria-live":`polite`,children:[h.jsx(`strong`,{children:r}),h.jsx(`br`,{}),u]})]})]})]})}function M(e){return new Map(e.trim().split(/\n\n+/).map(e=>{let[t,...n]=e.split(`
`);return[t,n]}))}var N=M([`sources
Pharmacology links a substance to its effects in living systems.
Identify the active ingredient separately from its formulation and brand.
Explain each source with an example and a manufacturing consequence.
Origin|Digoxin comes from foxglove, heparin can be isolated from porcine intestinal tissue, and penicillin was discovered in mould. Fermentation lets manufacturers grow a producing organism under controlled conditions and purify its product.
Semisynthesis|Amoxicillin retains a penicillin nucleus derived from fermentation. Chemists attach a different side chain, changing properties such as antibacterial spectrum. A semisynthetic medicine therefore combines a biological starting material with chemical modification.
Reading a label|The generic name identifies the active substance. Strength tells you how much is present per unit. Excipients help determine stability and release. Two tablets containing the same mass of active ingredient may release it at different rates.

routes
Choose the target site, desired onset and duration before choosing a route.
Bioavailability (F) measures the fraction reaching systemic circulation unchanged.
Bypassing the gut can prevent degradation and reduce first-pass loss.
First-pass reasoning|A drug can cross the intestinal wall yet have low systemic availability. If 80% enters portal blood and the liver extracts half on the first pass, only 40% of the original dose reaches systemic blood unchanged.
Speed versus persistence|A soluble IV preparation reaches blood immediately. A poorly soluble IM suspension dissolves gradually at the injection site. The slow release can prolong action even when the circulating drug itself is cleared quickly.
Local delivery|An inhaler deposits drug on airway surfaces, limiting the amount needed for bronchodilation. Poor coordination sends more into the mouth and less into the lungs. Technique can therefore explain an apparently ineffective medicine.

disposition
Volume of distribution (Vd) links drug amount to plasma concentration.
Clearance (CL) measures the volume of plasma cleared per unit time.
For linear one-compartment kinetics, half-life equals 0.693 × Vd ÷ CL.
Apparent volume|If 500 mg in the body gives a plasma concentration of 5 mg/L, Vd is 100 L. This calculated volume can exceed body water because tissue binding leaves little drug measurable in plasma.
Predict accumulation|Halving clearance at unchanged Vd doubles the half-life. With linear kinetics and an unchanged input rate, average steady-state concentration also doubles. The initial loading requirement can stay the same while the maintenance requirement falls.
Approach to steady state|With constant input from zero, each half-life closes half the remaining gap. Concentration reaches 50%, 75%, 87.5% and about 94% of its plateau after successive half-lives. Saturable elimination invalidates this simple prediction.

monitoring
Use a concentration when it can change a treatment decision.
Interpret the result against the time of sampling and the clinical picture.
Free drug can rise while total concentration appears reassuring.
When a level helps|A useful assay measures exposure that predicts benefit or harm better than dose alone. Routine levels add little when the effect is easily measured directly, as with blood pressure during ordinary antihypertensive therapy.
Sampling error|A sample taken during early distribution may overstate the concentration after equilibration. Digoxin enters tissues slowly, so a sample shortly after ingestion can appear misleadingly high. Check the assay’s recommended sampling window before interpreting it.
Binding example|Phenytoin binds extensively to albumin. With low albumin, a greater fraction circulates unbound. A low total concentration can coexist with ataxia and nystagmus. A directly measured free concentration can clarify the discrepancy.

metabolism
Biotransformation may terminate action, activate a precursor or generate toxicity.
Many oxidative reactions use CYP enzymes in smooth endoplasmic reticulum.
Predict an interaction by tracing which molecule produces the effect.
Microsomal oxidation|A CYP enzyme receives electrons from NADPH through a reductase. In a typical hydroxylation, one oxygen atom enters the substrate while the other forms water. The exposed hydroxyl group can then accept a conjugate.
Beyond the microsome|Plasma esterases can hydrolyse drugs before hepatic metabolism. Cytosolic enzymes carry out many conjugations. Glucuronidation is an important exception because its transferases reside in the endoplasmic reticulum.
Time course|Induction often requires synthesis of additional enzyme protein. Its effects build gradually and can persist after withdrawal while protein is degraded. Consequently, the concentration of an active substrate may rise several days after its inducer is stopped.

interactions
Locate the interaction before administration, during disposition or at the site of effect.
Predict the direction of change in exposure and clinical effect separately.
Stopping an interacting medicine can be as important as starting one.
Warfarin example|S-warfarin is cleared largely through CYP2C9. Inhibition by fluconazole can increase anticoagulation and raise the INR. The clinical effect evolves as existing clotting factors disappear, so the first measurement may miss the full change.
Different mechanism|An NSAID can damage gastric mucosa and impair platelet function. Bleeding risk with warfarin can therefore rise even if the INR stays unchanged. INR reflects coagulation factor activity and cannot capture every cause of bleeding.
Useful interaction|Probenecid competes for proximal tubular secretion of penicillin. Less penicillin enters urine by this route, prolonging systemic exposure. This example shows how a predictable interaction can sometimes be used intentionally.

receptors
Affinity describes binding. Efficacy describes the capacity to generate a response.
A receptor couples molecular recognition to a change in cell function.
The signalling pathway helps predict onset and duration.
Milliseconds|At a nicotinic acetylcholine receptor, agonist binding opens a cation channel. Inward current depolarises the motor end plate. The receptor and ion channel belong to the same molecular complex, allowing a rapid response.
Seconds to minutes|A β₂ receptor activates Gs, which stimulates adenylyl cyclase and increases cyclic AMP. Downstream signalling promotes airway smooth muscle relaxation. By contrast, the insulin receptor uses intrinsic tyrosine kinase activity to recruit intracellular signalling proteins.
Hours and beyond|Glucocorticoids cross the cell membrane and bind intracellular receptors. The complex changes gene transcription. New protein synthesis helps explain why major anti-inflammatory effects develop gradually and can persist after plasma concentrations fall.

response
A graded curve measures response magnitude in one preparation.
A quantal curve measures the fraction of a population reaching a defined endpoint.
Compare EC₅₀ horizontally and maximal effect vertically on the same axes.
Reading a graph|Suppose A reaches half its own maximum at 2 units and B at 10. A is five times as potent by EC₅₀. If B reaches a higher plateau, B still has greater maximal efficacy in that preparation.
Partial agonism|A partial agonist can stimulate an unoccupied receptor population. In the presence of a full agonist, it competes for binding but produces less activation per occupied receptor. The overall response can fall.
Therapeutic index|Divide the median toxic dose (TD₅₀) by the median effective dose (ED₅₀) for specified population endpoints. A ratio of 10 describes the separation of medians. Individual patients can still experience toxicity within the effective dose range.

reactions
An adverse event follows exposure. An adverse reaction implies suspected causation.
Distinguish predictable toxicity from immune injury using timing and phenotype.
Anaphylaxis can present with airway compromise or shock even without a rash.
Immediate reactions|In IgE-mediated allergy, antigen cross-links IgE on mast cells. Released mediators produce wheeze, urticaria, vasodilation and capillary leak. Suspected anaphylaxis requires emergency care and prompt intramuscular adrenaline. Antihistamines cannot reverse shock.
Other immune patterns|Type II reactions involve antibodies against cell-associated antigens (immune haemolysis). Type III reactions involve immune complexes (serum sickness). Type IV reactions involve T cells (contact dermatitis). These mechanisms help explain why reactions can first appear days after exposure.
Causality|Improvement after withdrawal supports a drug cause, although spontaneous recovery can mimic it. Review previous exposures, competing illnesses and other medicines. A deliberate repeat exposure after a severe reaction can be dangerous.

toxicity
Stabilisation takes priority over identifying the poison.
A toxidrome is a pattern of findings that suggests a shared mechanism.
Early absence of symptoms can conceal evolving organ injury.
Pattern recognition|Both sympathomimetic and antimuscarinic poisoning can cause agitation, dilated pupils and tachycardia. Sweating favours sympathomimetic excess. Dry skin, reduced bowel sounds and urinary retention favour muscarinic blockade. Mixed exposures can blur these patterns.
Antidote logic|Acetylcysteine helps restore glutathione after paracetamol overdose, limiting injury from its reactive metabolite. Fomepizole inhibits alcohol dehydrogenase, slowing conversion of methanol or ethylene glycol into toxic metabolites. One supports detoxification while the other blocks toxic activation.
Limits of charcoal|Activated charcoal adsorbs selected substances still in the gut. It binds alcohols, iron and lithium poorly. Aspiration can cause serious harm, so use depends on substance, timing and airway safety under specialist guidance.

genetics
Inherited variation can affect drug clearance, activation or tissue vulnerability.
Low enzyme activity has different consequences for active drugs and prodrugs.
Genotype is one predictor alongside organ function and interacting medicines.
Opposite predictions|A CYP2D6 poor metaboliser produces little morphine from codeine and may obtain inadequate analgesia. An ultrarapid metaboliser can generate high morphine concentrations and develop respiratory depression. A strong enzyme inhibitor can reduce activation even with a normal genotype.
Red cell vulnerability|G6PD generates NADPH needed to maintain reduced glutathione. Oxidant stress can therefore damage haemoglobin and red cell membranes in deficient individuals. Dark urine, pallor and jaundice suggest haemolysis after a trigger.
Testing pitfall|During acute haemolysis, the most vulnerable older cells disappear first. Remaining young red cells have higher enzyme activity and can give a deceptively normal G6PD result. Repeat assessment after recovery may be needed.

dependence
Tolerance can reflect faster clearance or weaker target response.
Physical dependence becomes evident when exposure falls abruptly.
Withdrawal symptoms often reveal the body’s compensatory response.
Two mechanisms|Repeated enzyme induction can lower the concentration achieved by a fixed dose (pharmacokinetic tolerance). Receptor desensitisation can weaken the effect despite an unchanged concentration (pharmacodynamic tolerance). Measuring exposure helps separate these mechanisms.
Rapid loss of response|Tachyphylaxis describes rapidly declining responses to repeated administration. Indirect sympathomimetics such as ephedrine release stored noradrenaline. Closely spaced doses can temporarily deplete the readily releasable pool, weakening the next response.
Unequal adaptation|Tolerance to opioid analgesia may develop more readily than tolerance to constipation. After abstinence, tolerance to respiratory depression can diminish. Resuming a previously tolerated amount may then cause fatal respiratory depression, a key reason to address overdose prevention during recovery.

essential
An essential medicines list turns population health priorities into purchasing choices.
Selection considers clinical benefit, preventable harm, feasibility and total cost.
Promotional claims need a fair comparator and an absolute measure of benefit.
From evidence to access|A medicine may perform well in trials yet require refrigeration or laboratory monitoring that a clinic cannot reliably provide. Selection should include the formulation, level of care and resources needed to deliver the expected benefit safely.
Read the denominator|Imagine a one-year trial in which events fall from 4 in 100 to 3 in 100. A brochure may highlight a 25% relative reduction. The absolute reduction is one percentage point, equivalent to treating 100 similar people for one year to prevent one event on average.
Audit the claim|Check whether the trial measured patient outcomes or a surrogate marker. Look for comparable doses, complete adverse event reporting and follow-up long enough to detect important harms.

selection
A personal drug is a preferred choice for a defined clinical problem.
Compare drug classes first, then select a preparation and regimen.
Verify that the choice still fits the individual before prescribing.
Set the endpoint|For uncomplicated fever with distress, the immediate goal may be improved comfort and oral intake. Normalising every temperature reading is a poor substitute for assessing the underlying illness and checking for danger signs.
Compare alternatives|Paracetamol provides analgesia and antipyresis with little anti-inflammatory activity. Ibuprofen adds anti-inflammatory action but raises gastrointestinal and renal concerns, especially with dehydration. The value of that additional action depends on the treatment objective.
Recheck the choice|An apparently suitable paracetamol plan may duplicate a combination cold remedy. Review every active ingredient and relevant liver history. Agree on signs of improvement, when to reassess and which worsening symptoms should prompt earlier evaluation.

prescribing
Dose is the amount given each time. Strength describes the product supplied.
Distinguish a weight-based daily total from a weight-based single dose.
Make instructions understandable to the dispenser and the person taking the medicine.
Calculation exercise|For a fictional liquid containing 100 mg in 5 mL, the concentration is 20 mg/mL. A prescribed 60 mg dose occupies 3 mL. Two doses daily for five days require 30 mL in total. Check by multiplying volume by concentration.
Prevent decimal errors|Write 0.5 mg because the decimal point in .5 mg can be missed. Write 5 mg because 5.0 mg can be misread as 50 mg. Write micrograms in full to prevent confusion with milligrams.
Pregnancy review|Establish gestational age and treatment urgency. Exposure during organ formation can affect structure, while later exposure may alter growth or neonatal adaptation. Check medicine-specific evidence and the consequences of leaving maternal disease untreated.

counselling
Start by asking what the person already understands and what worries them.
Use familiar terms and connect each instruction to a daily activity.
Confirm understanding with teach-back and practical demonstration.
Explain the benefit|A preventive medicine may have no immediately perceptible effect. Explain how progress will be measured and when it will be reviewed. Ask about practical barriers such as shift work, cost, swallowing difficulty and access to refills.
Demonstrate a skill|For a liquid medicine, show the dose mark on an oral syringe and ask the learner to draw up the intended volume. Check that the syringe scale matches the written instructions. Household teaspoons vary considerably in capacity.
Close the visit|Ask, “How will you take this when you get home?” If the answer reveals confusion, explain it differently and check again. Provide a written plan distinguishing expected effects, problems needing review and emergencies such as sudden breathing difficulty.

antimicrobials
β-lactams weaken the cell wall. Polymyxins damage the membrane beneath it.
Tetracyclines and aminoglycosides act on 30S. Macrolides and linezolid act on 50S.
Bacteriostatic drugs inhibit growth. Bactericidal drugs kill susceptible bacteria under the conditions tested.
Selective toxicity|Human cells lack peptidoglycan. Blocking its assembly weakens a growing bacterial wall while sparing that specific host target. Mycoplasma lacks a cell wall altogether, so a β-lactam has no useful target even at high exposure.
Ribosome contrast|The bacterial 70S ribosome contains 30S and 50S subunits. Tetracyclines interrupt delivery of the next amino acid and usually arrest growth. Aminoglycosides distort decoding, producing abnormal proteins and contributing to bacterial killing despite acting on the same subunit.
Read a culture result|The minimum inhibitory concentration (MIC) is the lowest tested concentration preventing visible growth under standard conditions. Demonstrating killing requires a separate viability assessment. Neither measurement alone establishes that adequate exposure will occur at the infected site.

stewardship
Empirical therapy targets likely pathogens while evidence is pending.
Definitive therapy uses the organism, susceptibility result and clinical response.
A new infection during treatment requires a fresh diagnosis.
Selection pressure|Antibiotics suppress susceptible organisms and leave resistant populations with less competition. Exposure for a viral illness can therefore select resistant gut organisms without providing a corresponding benefit to the patient.
Interpreting cultures|Bacteria in a sample can represent contamination, colonisation or invasive infection. A positive urine culture in a person without urinary symptoms often represents asymptomatic bacteriuria. Important exceptions where treatment may be indicated include pregnancy and selected invasive urological procedures.
Failure analysis|Persistent fever despite an apparently active agent may reflect an undrained abscess, poor tissue penetration or an incorrect diagnosis. Recheck these possibilities before broadening treatment. New watery diarrhoea after antibiotic exposure raises a different question about C. difficile infection.

sulfonamides
Sulfonamides mimic PABA and interrupt bacterial folate synthesis.
Trimethoprim limits regeneration of tetrahydrofolate at a later step.
Sequential blockade restricts the supply of building blocks for DNA.
Selective toxicity|Humans obtain folate from the diet and lack dihydropteroate synthase. Human cells do contain dihydrofolate reductase, but trimethoprim has much greater affinity for the bacterial enzyme. This selectivity becomes less protective at high exposure or with pre-existing folate deficiency.
Why combine them|Sulfonamides reduce the supply of dihydrofolate while trimethoprim restricts use of what remains. The combination can produce greater inhibition than either component alone. Altered target enzymes or increased PABA production can weaken this effect.
Potassium warning|Trimethoprim can reduce distal nephron sodium entry through epithelial sodium channels. The resulting fall in potassium secretion explains hyperkalaemia risk, especially with impaired renal function or another drug that promotes potassium retention.

gram-negative
Gram-negative activity requires entry across an outer membrane and survival inside it.
Pseudomonas needs specific consideration when selecting empirical coverage.
Aminoglycosides depend on energy-dependent entry and show concentration-dependent killing.
Three barriers|A porin change reduces incoming drug, an efflux pump removes drug that enters, and a periplasmic β-lactamase can hydrolyse it before it reaches a penicillin-binding protein. Several barriers may operate in the same isolate.
Aminoglycoside example|Gentamicin and amikacin bind the 30S subunit and promote misreading. Their polar structure limits oral absorption, and renal elimination makes accumulation likely when filtration declines. Monitoring is important because cochlear or vestibular injury can persist after treatment.
Fluoroquinolone comparison|Ciprofloxacin inhibits bacterial DNA topoisomerases and has activity against some susceptible Pseudomonas isolates. Moxifloxacin lacks reliable antipseudomonal activity. Class membership alone cannot predict coverage, and resistance can emerge through target changes or efflux.

penicillins
The β-lactam ring reacts with enzymes that cross-link growing cell walls.
Side chains influence acid stability, bacterial entry and susceptibility to hydrolysis.
For penicillins, time above the MIC is a key predictor of activity.
Structure and delivery|Penicillin G is acid labile, making oral exposure unreliable. Penicillin V has greater acid stability. Benzathine penicillin G forms a slowly absorbed intramuscular depot, giving prolonged low concentrations that are unsuitable for infections requiring high cerebrospinal fluid exposure.
Resistance logic|A β-lactamase opens the ring before the drug reaches its target. Clavulanate can inhibit selected enzymes. An altered target such as PBP2a in MRSA still binds most β-lactams poorly even when hydrolysis is prevented.
Allergy history|Ask how soon symptoms began and whether there were hives, breathing difficulty, blistering or organ injury. Isolated nausea suggests intolerance. An immediate systemic reaction or severe delayed skin reaction changes future antibiotic decisions substantially.

cephalosporins
Use generation to organise examples, then learn the exceptions by name.
Access to the infected compartment matters as much as in-vitro activity.
Check for intrinsic gaps such as Enterococcus and Listeria.
Within one generation|Ceftriaxone and ceftazidime are both third-generation agents. Ceftriaxone is useful against susceptible pneumococci, whereas ceftazidime adds antipseudomonal activity and has weaker Gram-positive coverage. Substituting one for the other can leave the likely pathogen untreated.
Meningitis reasoning|Inflammation increases penetration of selected drugs across the blood–brain barrier. Cefotaxime and ceftriaxone can attain useful cerebrospinal fluid levels against susceptible organisms. When Listeria is a concern, their intrinsic spectrum gap still requires separate consideration.
Elimination and harm|Many cephalosporins rely heavily on renal clearance. Accumulated cefepime can cause confusion, myoclonus or seizures. Ceftriaxone also undergoes biliary excretion and can precipitate with calcium in bile, producing reversible sludge.

tetracyclines
Tetracyclines occupy the 30S A site and prevent addition of new amino acids.
Intracellular distribution helps explain activity against rickettsiae and chlamydiae.
Chelation links impaired gut absorption with deposition in mineralising tissues.
Translation sequence|Normally a charged transfer RNA enters the acceptor site with its amino acid. Blocking that entry deprives the growing chain of its next residue. Translation pauses without the decoding errors characteristic of aminoglycosides.
Resistance mechanisms|An efflux pump lowers the concentration reaching the ribosome. A ribosomal protection protein instead helps translation continue despite drug exposure. Both mechanisms reduce activity even when the organism possesses the usual 30S target.
Choosing a member|Older tetracycline depends substantially on renal elimination. Doxycycline has significant intestinal elimination and is less prone to accumulation in renal impairment. When counselling, distinguish reduced absorption with mineral supplements from local oesophageal injury when a capsule lodges after swallowing.

anaerobes
Suspect anaerobes when infection follows mucosal disruption into poorly oxygenated tissue.
Low oxygen favours metronidazole activation and limits aminoglycoside uptake.
Abscess drainage can be decisive even when the organism is susceptible.
Where to look|A perforated bowel can seed both facultative Gram-negative bacilli and obligate anaerobes such as Bacteroides fragilis. Tissue necrosis and reduced perfusion favour anaerobic growth. Gas or foul odour may provide clues, but their absence cannot exclude infection.
Specimen quality|Deep aspirate or tissue collected with appropriate anaerobic transport preserves organisms vulnerable to oxygen. A superficial swab may capture colonising flora and miss the organisms driving a deep infection.
Compare options|Metronidazole damages DNA after reductive activation. Clindamycin inhibits translation at 50S and covers some oral anaerobes, but resistance limits its reliability against B. fragilis. Its association with C. difficile colitis also matters when weighing alternatives.
`,`antivirals
Aciclovir depends on a herpes enzyme for its first activation step.
HIV reverse transcriptase makes DNA, integrase inserts it and protease enables maturation.
A falling HIV RNA level indicates suppression. Latent infection can persist.
Selective activation|In HSV-infected cells, viral thymidine kinase starts phosphorylation. The active triphosphate competes with dGTP and lacks the group needed to extend DNA. Loss of viral kinase activity can therefore confer resistance even when the polymerase remains susceptible.
Two routes to one target|Lamivudine mimics a nucleoside and tenofovir a nucleotide. Their active forms interrupt DNA elongation. Efavirenz binds a separate pocket on HIV-1 reverse transcriptase and changes its shape without entering the DNA strand.
Why combine drugs?|A resistant variant that survives one drug may still be susceptible to another. For example, dolutegravir plus two active nucleoside or nucleotide analogues puts pressure on two separate replication steps. Missed doses and interactions can undermine that protection.

malaria
Blood-stage parasites produce the fever and organ complications of falciparum malaria.
Travel prophylaxis depends on destination, resistance and individual risk.
Severe malaria requires urgent parenteral therapy even if the patient can swallow.
Prevention window|Doxycycline chiefly suppresses blood stages, so protection must continue while parasites can still emerge from the liver after travel. Atovaquone–proguanil also acts on developing liver stages of falciparum and has a shorter post-travel course.
Why pair drugs?|Artemisinin derivatives act rapidly but disappear rapidly. In artemether–lumefantrine, lumefantrine persists to clear residual parasites. Reduced susceptibility to the partner drug compromises cure even after an early improvement in fever.
Recurrence vocabulary|Survival of the original blood infection causes recrudescence. A new mosquito inoculation causes reinfection. Relapse from dormant liver forms occurs in vivax and ovale malaria. Primaquine can cause oxidative haemolysis in G6PD deficiency, so radical cure requires assessment of enzyme activity.

parasites
Microfilariae circulate in blood while adult lymphatic filariae inhabit lymphatic vessels.
Coexisting filarial infections can change the safety of population treatment.
Visceral leishmaniasis involves macrophages in the spleen, liver and marrow.
Transmission versus disability|Lowering circulating microfilariae reduces the chance that mosquitoes acquire the parasite. Established lymphatic damage can persist after parasite clearance. Skin care, management of secondary infection and lymphoedema care therefore address a separate source of morbidity.
Inflammatory reactions|Rapid killing of microfilariae may provoke fever and itching. Diethylcarbamazine can provoke serious ocular inflammation in onchocerciasis. Heavy Loa loa microfilaraemia raises the risk of neurological complications with certain microfilaricides, including ivermectin.
Why a liposomal drug?|The macrophage system takes up lipid particles, helping deliver amphotericin B to infected tissues. The drug binds parasite membrane sterols. Liposomal delivery reduces renal exposure compared with conventional amphotericin, yet potassium loss and kidney injury remain possible.

cancer
S-phase cells are particularly vulnerable to depletion of DNA precursors.
Folinic acid bypasses the enzyme blocked by methotrexate.
Delayed renal clearance prolongs exposure and can turn a planned course into severe toxicity.
Tissues at risk|Marrow progenitors and intestinal crypt cells also divide rapidly. Damage explains the combination of infection risk from neutropenia, bleeding from thrombocytopenia and painful mucosal ulceration. Different cell turnover times mean these effects may emerge after the infusion ends.
A cycle of toxicity|Methotrexate and its metabolites can precipitate in acidic urine. Tubular injury impairs drug elimination, which increases systemic exposure and further injury. Rising creatinine and a concentration above the expected time curve are therefore linked warning signs.
Match protection to injury|Leucovorin restores usable folates during methotrexate rescue. Mesna instead supplies a sulfhydryl group that binds the reactive metabolite acrolein in urine during ifosfamide treatment. Each protects against a particular mechanism of injury.

immunosuppression
Ciclosporin and tacrolimus both reduce production of IL-2.
Sirolimus interferes with the proliferative response to IL-2.
Rising creatinine in a transplant recipient requires assessment for both drug toxicity and rejection.
Follow the signal|T-cell receptor activation raises intracellular calcium. Calcineurin then removes phosphate from NFAT, allowing this transcription factor to enter the nucleus. The ciclosporin–cyclophilin complex interrupts that step and reduces cytokine transcription.
Compare binding partners|Tacrolimus binds FKBP12 to inhibit calcineurin. Sirolimus binds the same intracellular protein but the complex inhibits mTOR instead. The shared binding partner alone cannot predict which stage of T-cell activation the drug affects.
Predict an interaction|Clarithromycin inhibits CYP3A and can raise ciclosporin exposure, worsening renal vasoconstriction and hypertension. Rifampicin induces metabolism and can reduce immunosuppression. Changes in concurrent treatment warrant specialist review of concentrations and graft function.

nsaids
Prostaglandins sensitise pain endings and help maintain renal and gastric protection.
Aspirin’s platelet effect persists for the life of the affected platelet.
COX-2 selectivity reduces some gastrointestinal toxicity while renal and vascular risks remain.
Why inflamed tissue hurts|PGE₂ lowers the activation threshold of peripheral pain fibres. Suppressing its synthesis reduces the exaggerated response to pressure or movement. This explains why an NSAID can ease a swollen joint without correcting the underlying autoimmune process.
Predict kidney injury|During volume depletion, local prostaglandins help dilate the afferent arteriole. NSAID exposure removes this support. A diuretic can worsen volume depletion and an ACE inhibitor can lower efferent resistance, further reducing glomerular filtration pressure.
Explain ulceration|Loss of mucosal prostaglandins reduces mucus, bicarbonate and blood flow. Aspirin also impairs platelet aggregation, so an existing lesion can bleed more readily. Taking tablets with food may ease dyspepsia but cannot eliminate ulcer risk.

gout
Treat the painful inflammatory flare and the underlying urate excess as separate problems.
Colchicine reduces neutrophil activity without lowering serum urate.
A normal serum urate during a flare cannot exclude gout.
From crystal to pain|Macrophages ingest monosodium urate crystals, activating the inflammasome and releasing IL-1β. Recruited neutrophils amplify swelling and tenderness. Colchicine disrupts microtubule assembly, impairing the migration and activity of these inflammatory cells.
Why prevention takes time|Xanthine oxidase normally converts hypoxanthine to xanthine and then to uric acid. Inhibiting this enzyme lowers new urate production. Existing deposits dissolve slowly and early mobilisation can trigger flares, explaining temporary anti-inflammatory prophylaxis when starting urate lowering.
Interaction to remember|Xanthine oxidase also inactivates mercaptopurine, an active product of azathioprine. Combining these medicines with a xanthine oxidase inhibitor can cause profound marrow suppression. Check for thiopurines before selecting preventive therapy.

dmards
Persistent synovitis can damage cartilage and bone despite adequate pain relief.
Methotrexate for rheumatoid arthritis is generally taken once weekly.
The target of treatment is remission or low disease activity, assessed repeatedly.
Bridge versus maintenance|Glucocorticoids can quickly suppress swollen joints while a conventional disease-modifying drug takes effect. Prolonged glucocorticoid exposure increases infection, osteoporosis and metabolic risk. Joint counts, function and inflammatory markers help judge response beyond the immediate change in pain.
Weekly dosing safety|Specify a single day of the week. New mouth ulcers, bruising or fever may signal methotrexate toxicity. Impaired renal clearance or additional antifolate exposure from trimethoprim can increase risk even at previously tolerated doses.
Why screen for tuberculosis?|TNF helps maintain granulomas containing mycobacteria. Blocking it can release this restraint and allow latent infection to reactivate. A negative symptom history alone cannot rule out latent infection before starting a TNF inhibitor.

blockade
An agonist and an antagonist can both produce flaccid paralysis by different mechanisms.
Train-of-four fade suggests competitive blockade or a phase II depolarising block.
A paralysed patient may be fully conscious and able to feel pain.
Normal transmission|Acetylcholine briefly opens nicotinic channels at the motor end plate. The resulting local potential recruits voltage-gated sodium channels to start a muscle action potential. Rapid acetylcholine hydrolysis allows the membrane to reset for the next impulse.
Two ways to fail|Rocuronium reduces the number of available receptors so the potential may never reach threshold. Succinylcholine initially reaches threshold, but sustained depolarisation prevents sodium channels recovering from inactivation. This explains the initial visible twitching with succinylcholine.
Locate the effect|Baclofen reduces spinal excitatory transmission and can ease spasticity. Dantrolene acts beyond the neuromuscular junction, reducing calcium release inside the muscle fibre. Neither mechanism depends on competing for the end-plate receptor.

succinylcholine
A brief depolarising block can become prolonged when plasma enzyme activity is low.
Established denervation or major burns can greatly increase potassium release.
Ventilation and adequate anaesthesia must continue throughout unexpected paralysis.
Two different enzymes|Junctional acetylcholinesterase rapidly removes acetylcholine but poorly hydrolyses succinylcholine. The drug diffuses away from the junction and is broken down by plasma butyrylcholinesterase. An inherited enzyme variant may first become apparent as prolonged apnoea after anaesthesia.
Interpreting a dibucaine number|Dibucaine inhibits typical plasma cholinesterase strongly. A low percentage of inhibition suggests an atypical enzyme. Measuring total enzyme activity separately helps distinguish altered enzyme quality from a reduced quantity of normal enzyme.
Potassium versus heat|Depolarisation permits potassium efflux through many extra receptors after denervation. Malignant hyperthermia has a different mechanism involving uncontrolled muscle calcium release. Rising expired carbon dioxide and rigidity can precede marked fever during this anaesthetic emergency.

pancuronium
Pancuronium blocks muscle nicotinic receptors without activating them.
Long duration and renal elimination make residual paralysis a concern.
Cardiac vagal blockade can increase heart rate during anaesthesia.
From receptor to twitch|A normal motor impulse releases more acetylcholine than is usually needed for contraction. As pancuronium occupies increasing numbers of receptors, this safety margin shrinks. Eventually the local depolarisation cannot initiate a propagated muscle action potential.
Compare aminosteroids|Pancuronium acts for longer and has more prominent vagolytic effects than vecuronium. Rocuronium has a comparatively fast onset. These differences influence the choice of agent when rapid airway control, stable heart rate or predictable recovery is important.
Why weakness can persist|Renal impairment slows elimination. Magnesium and aminoglycosides can also reduce acetylcholine release and intensify weakness. Visible breathing may return before pharyngeal strength, so unaided respiratory movement alone cannot establish safe recovery.

reversal
Neostigmine raises junctional acetylcholine and requires some spontaneous recovery.
Glycopyrrolate limits unwanted muscarinic stimulation during reversal.
A quantitative train-of-four ratio of at least 0.9 is a recovery criterion.
Read the trace|Four stimuli are delivered to a peripheral motor nerve. Compare the fourth twitch amplitude with the first. Four visible twitches can still conceal significant residual block, for example when the fourth response is only 60% as strong as the first.
Why reversal has a ceiling|Once acetylcholinesterase is extensively inhibited, further neostigmine provides little extra acetylcholine. In deep competitive block too few receptors are available. In phase I depolarising block, more agonist activity can sustain the problem.
A different strategy|Sugammadex encapsulates free rocuronium or vecuronium in plasma. This favours movement of blocker away from the junction without raising acetylcholine. Its specificity explains why the same approach does not reverse atracurium or succinylcholine.

myasthenia
Fatigable weakness reflects impaired transmission at the motor end plate.
Pyridostigmine improves transmission while immune therapy addresses ongoing injury.
New difficulty swallowing, weak cough or breathlessness may signal impending crisis.
Why repetition matters|In common antibody-positive disease, fewer functional acetylcholine receptors remain and junctional folds are damaged. The normal decline in transmitter release during repeated activity can then drop some end-plate potentials below threshold. Ptosis may worsen during sustained upward gaze.
Two causes of worsening weakness|Disease progression and excessive cholinesterase inhibition can both impair strength. Profuse salivation, diarrhoea, small pupils and fasciculations suggest cholinergic excess. Respiratory deterioration needs urgent assessment before changing medication.
Match treatment to timing|Plasma exchange removes circulating pathogenic antibodies. IV immunoglobulin modifies immune activity. Both can act faster than maintenance agents such as azathioprine. Their benefit is temporary, so longer-term disease control remains a separate goal.

antihistamines
H1 signalling contributes to the wheal, flare and itch of urticaria.
Brain penetration predicts much of the difference in sedation between agents.
Anaphylaxis with breathing or circulatory compromise requires immediate IM adrenaline.
Explain the skin response|Histamine increases permeability of small venules, allowing plasma to enter tissue and form the raised wheal. Vasodilation and sensory nerve reflexes contribute to surrounding redness. Stimulation of sensory endings produces itch.
Inverse agonism|H1 receptors can signal spontaneously. An inverse agonist favours their inactive state. It can reduce responses to released histamine while other mediators, such as leukotrienes, continue to act. This helps explain incomplete relief of nasal obstruction.
Choosing by task|Promethazine enters the brain and dampens vestibular signals, which can help motion sickness but impairs alertness. Fexofenadine has little central activity and better suits daytime allergy. Older adults are especially vulnerable to confusion and falls with sedating antimuscarinic agents.

antifungals
Polyenes bind existing membrane sterol while azoles impair its production.
Echinocandins weaken the glucan wall, a structure absent from human cells.
Infection site, fungal species and host immunity all influence drug selection.
Target versus toxicity|Fungal membranes contain ergosterol while human membranes contain cholesterol. Amphotericin B preferentially binds ergosterol, yet incomplete selectivity contributes to host injury. Renal tubular dysfunction can cause potassium and magnesium wasting even before major changes in filtration.
Why tissue access matters|Swallowed nystatin has negligible systemic absorption, which suits local exposure in oral candidiasis. A bloodstream infection requires an agent that reaches the circulation. Echinocandins are useful in candidemia but have poor urinary concentrations for bladder infection.
Combination example|Amphotericin B and flucytosine can be combined during induction for cryptococcal meningitis. Flucytosine resistance emerges readily during monotherapy. Reduced kidney function increases flucytosine exposure and the risk of marrow toxicity, linking renal monitoring to blood counts.

leprosy
Multidrug therapy combines rapid bacterial killing with protection against resistance.
New nerve pain or weakness needs urgent assessment even during effective treatment.
Dapsone can impair oxygen delivery through both haemolysis and methaemoglobinaemia.
Classify before counting months|Under WHO operational criteria, one to five lesions without demonstrated bacilli or nerve involvement generally indicate paucibacillary disease. More extensive lesions, nerve involvement or bacilli on a slit-skin smear support multibacillary classification. Apply the current national programme criteria.
Reaction or relapse?|A type 1 reaction may acutely inflame existing lesions and nerves. Type 2 reaction (erythema nodosum leprosum) often presents with tender new nodules and systemic symptoms. Immune reactions can occur after bacterial killing and do not alone establish resistance.
Counselling by colour|Rifampicin can turn tears and urine orange. Clofazimine darkens skin over time. In contrast, blue lips or unexplained breathlessness during dapsone exposure warrant urgent evaluation for oxidised haemoglobin that cannot carry oxygen normally.

scabies
Scabies mites burrow into superficial skin. Head lice live on scalp hair.
Permethrin preparations for scabies and lice differ in concentration and use.
New burrows are more suggestive of active scabies than persistent itch alone.
Why contacts matter|Itching largely reflects hypersensitivity to mite products. Symptoms can take several weeks to appear after a first infestation. An apparently well household contact can therefore carry mites and reinfest someone who has completed treatment.
Explain the repeat application|A few eggs may survive the initial exposure. Appropriately timed retreatment targets newly hatched mites. Before assuming resistance, check whether hands were washed without reapplication, areas under nails were missed or close contacts remained untreated.
Recognise high burden|Crusted scabies may cause extensive thick scale with surprisingly little itch. Large mite numbers increase spread through bedding and contact. Specialist management often combines oral ivermectin with topical therapy and measures to improve penetration through crusts.

psoriasis
Plaques reflect immune-driven inflammation with accelerated epidermal turnover.
Skin thickness, treated area and vehicle all influence topical steroid exposure.
Vitamin D analogues can help control plaques while limiting steroid exposure.
Why plaques form|IL-23 sustains immune cells that release IL-17, a signal that drives skin inflammation. Keratinocytes proliferate rapidly and mature abnormally. Accumulated surface cells produce scale while dilated vessels and inflammation contribute to redness.
Pair actions|A topical corticosteroid reduces inflammatory signalling. Calcipotriol binds the vitamin D receptor and helps regulate keratinocyte proliferation and differentiation. Their complementary effects explain combined preparations for suitable plaque sites. Calcipotriol may irritate delicate skin.
Think beyond potency|A thick elbow plaque limits penetration, while thin flexural skin and natural occlusion increase absorption. Using the same potent ointment at both sites can cause avoidable damage in folds. New prolonged morning stiffness or swollen digits warrants assessment for associated arthritis.

acne
Follicular plugging produces comedones. Inflammation produces papules and pustules.
Retinoids reduce formation of new microcomedones across acne-prone skin.
Pregnancy risk must be assessed before choosing retinoids or tetracyclines.
Build the mechanism|Androgens increase sebum production. Retained keratin and sebum obstruct the follicle and favour Cutibacterium acnes growth. Inflammatory signalling and rupture of the follicular wall can then produce deeper lesions with a greater risk of scarring.
Why combine topical agents?|Adapalene helps clear follicular obstruction. Benzoyl peroxide releases reactive oxygen species that reduce bacterial numbers without the usual selection for antibiotic resistance. Combined irritation can reduce adherence, so gentle cleansing and a non-comedogenic moisturiser can support continued use.
Escalation clues|Persistent painful nodules, scarring or severe psychological impact justify timely review. Oral isotretinoin reduces sebaceous gland size and sebum production. Dry lips are common, while changes in liver enzymes and lipids require appropriate monitoring.

vitiligo
Vitiligo involves loss of functional melanocytes and sharply demarcated depigmentation.
Suppressing active disease and restoring pigment are distinct therapeutic goals.
Hair follicles can supply cells for repigmentation, helping explain differences by site.
Why pigment returns in dots|Surviving melanocyte precursors in follicles can migrate into nearby epidermis. Small islands of pigment may first appear around hairs and then enlarge. Fingertips and areas with white hairs often respond less readily than hair-bearing facial skin.
Choose by site|Topical tacrolimus suppresses calcineurin-dependent T-cell signalling. It can cause transient burning but avoids steroid-induced skin thinning, an advantage around thin facial skin. Response is gradual and can be assessed with photographs under consistent lighting.
Compare light treatments|Narrowband UVB can modulate local immunity and stimulate melanocyte activity without a photosensitiser. PUVA combines psoralen with UVA and requires additional precautions against phototoxic burns and eye exposure. Both require supervised treatment.

cholinergic
All autonomic preganglionic fibres release acetylcholine onto neuronal nicotinic receptors.
Most parasympathetic effector responses and sympathetic sweating use muscarinic receptors.
Acetylcholinesterase inhibition amplifies transmission wherever the drug reaches active cholinergic synapses.
Trace the exceptions|A sympathetic fibre to an eccrine sweat gland releases acetylcholine at its target. The adrenal medulla receives preganglionic cholinergic input directly. Its chromaffin cells respond through Nn channels by releasing catecholamines into blood.
Same receptor, different response|M3 signalling increases intracellular calcium. In bronchial smooth muscle this favours contraction. In vascular endothelium it activates nitric oxide synthesis. Nitric oxide then diffuses to adjacent smooth muscle and raises cyclic GMP, producing relaxation.
Predict distribution|Neostigmine carries a permanent positive charge and enters the brain poorly. Donepezil reaches central cholinergic synapses. This difference helps explain why an enzyme inhibitor used for peripheral muscle weakness cannot simply substitute for one used in dementia.

poisoning
Respiratory failure can result from secretions, bronchospasm, muscle weakness and central depression together.
Atropine treats muscarinic effects while respiratory muscle weakness may persist.
Oxime benefit depends on the compound and how much inhibited enzyme remains reactivatable.
Sort the findings|Wet lungs, sweating, diarrhoea and slow pulse point to muscarinic excess. Twitching followed by weakness suggests nicotinic involvement at the motor end plate. Confusion or seizures indicate central toxicity. A normal pulse cannot exclude serious poisoning.
What ageing means|The phosphorylated enzyme can undergo a further chemical change that stabilises the bond. After this change, pralidoxime cannot restore that enzyme molecule. The rate varies between organophosphates, making early specialist input important.
Monitor beyond secretions|Air entry may improve after atropine while neck flexion, cough and respiratory effort remain weak. An intermediate syndrome can appear over the following days after apparent improvement. Continued respiratory assessment is essential even when the chest sounds clearer.

adrenergic
α₁ stimulation constricts vessels, β₁ increases cardiac drive and β₂ relaxes airways.
Indirect sympathomimetics depend on available neuronal transmitter.
IM adrenaline addresses several life-threatening features of anaphylaxis simultaneously.
Receptor to response|α₁ couples to Gq and raises smooth muscle calcium. Both β₁ and β₂ couple to Gs and raise cyclic AMP. Cardiac cells respond with increased calcium availability, whereas bronchial smooth muscle becomes less responsive to the contractile stimulus.
Predict the pulse|Phenylephrine raises vascular resistance and arterial pressure. Baroreceptor activation can then increase vagal activity and slow the heart. A fall in pulse rate here reflects a reflex despite stimulation of an adrenergic receptor.
Explain the emergency choice|An inhaled β₂ agonist may help persistent wheeze but cannot adequately reverse widespread vasodilation or laryngeal oedema. Adrenaline adds vasoconstriction and cardiac support. Its β₂ activity also helps limit further mediator release from mast cells.

antagonists
α₁ blockade lowers vascular tone and can impair compensation on standing.
β₁ blockade slows the heart and reduces renin release.
In pheochromocytoma, establish adequate α blockade before any required β blockade.
Why sequence matters|A catecholamine-secreting tumour can generate intense α-mediated vasoconstriction. Starting a nonselective β blocker first removes β₂-mediated vasodilation while leaving vascular constriction intact. The resulting rise in resistance can precipitate a dangerous hypertensive crisis.
Explain reflex tachycardia|Presynaptic α₂ receptors normally restrain noradrenaline release. Nonselective α antagonists remove this feedback as well as lowering vascular resistance. A selective α₁ antagonist preserves more of the feedback, although postural dizziness can still occur.
Diabetes and asthma|β blockade can mask the palpitations and tremor of hypoglycaemia while cholinergic sweating persists. β₂ blockade can also impair glucose recovery and narrow airways. Relative β₁ selectivity reduces some of these concerns but declines at higher exposure.
`,`atenolol
β₁ blockade slows the sinus node and conduction through the AV node.
Reduced contractility and rate lower oxygen demand in exertional angina.
Renal impairment can prolong exposure and exaggerate bradycardia.
Trace the signal|Cardiac β₁ receptors normally activate Gs and adenylyl cyclase. Blocking that signal reduces cyclic AMP, slowing pacemaker depolarisation and decreasing calcium entry into contracting cells.
Explain the pressure fall|The immediate change is a fall in cardiac output. Reduced renin release from juxtaglomerular cells also limits angiotensin II formation and aldosterone secretion.
Compare with propranolol|Atenolol is relatively hydrophilic and enters the brain less readily. Its preference for β₁ receptors reduces bronchial effects at usual exposure, but asthma still warrants caution.
Recognise a withdrawal effect|Abrupt interruption after regular use can provoke rebound tachycardia and worsening angina. A supervised reduction is especially important in ischaemic heart disease.

nicotine
Neuronal nicotinic receptors are ligand-gated cation channels.
Rapid peaks reinforce smoking behaviour. Slower delivery helps control withdrawal.
Tobacco smoke induces CYP1A2 through combustion products.
From puff to reward|Inhaled nicotine quickly reaches the brain. Activation of α4β2-containing receptors in reward circuits promotes dopamine release in the nucleus accumbens. Repeated pairing with activities such as eating creates learned triggers for craving.
Why combine formulations?|A patch supplies background nicotine. Gum or lozenges add a shorter pulse for a specific craving. Rapid continuous chewing encourages swallowing and can produce hiccups or nausea.
Partial agonism|Varenicline supplies some receptor stimulation during abstinence. Its high affinity also limits the extra reward from nicotine if smoking resumes. Nausea and vivid dreams can affect adherence.
Interaction to remember|Stopping smoking can increase clozapine exposure even during nicotine replacement because smoke-related enzyme induction fades. Medication review may prevent toxicity.

ocular
Pupil diameter and lens accommodation depend on different muscles.
Aqueous pressure reflects production and resistance to drainage.
Topical eye drops can reach the systemic circulation.
Follow the fluid|The ciliary processes secrete aqueous humour into the posterior chamber. It passes through the pupil into the anterior chamber and drains mainly through the trabecular meshwork and Schlemm canal. A second route runs through the ciliary muscle.
Compare pressure treatments|Dorzolamide inhibits carbonic anhydrase in the ciliary epithelium. Reduced bicarbonate transport decreases fluid secretion. Prostaglandin analogues enhance outflow and may gradually darken the iris or lengthen lashes.
Explain near blur|Ciliary muscle contraction relaxes zonular tension so the lens rounds for near vision. A muscarinic antagonist prevents this response. An isolated radial muscle stimulant preserves accommodation.
Reduce systemic exposure|Gentle eyelid closure and pressure over the tear duct after administration limit drainage into the nose, where vascular mucosa can absorb the drug.

ent
Localise ear pain before selecting a preparation.
Intranasal steroids target inflammation across several phases of allergic rhinitis.
Suppressing vertigo for too long can delay vestibular compensation.
Early versus late allergy|Mast-cell histamine stimulates sensory nerves and causes itching and sneezing. Later recruitment of inflammatory cells sustains congestion. H₁ blockade often relieves itching sooner, while regular nasal corticosteroids improve persistent obstruction over several days.
Explain spray technique|Directing the spray away from the nasal septum reduces local trauma and bleeding. A gentle sniff limits runoff into the throat. Check technique before attributing persistent symptoms to treatment failure.
Ear-drop safety|Pain on moving the pinna suggests external canal inflammation. A perforation or ventilation tube allows drops to enter the middle ear, making potentially ototoxic aminoglycoside preparations a concern.
Positional vertigo|Brief spinning triggered by head movement may reflect displaced otoliths. Repositioning addresses the mechanical cause, whereas sedating antihistamines mainly blunt symptoms.

antimuscarinics
Organ effects depend on receptor subtype, local exposure and baseline cholinergic tone.
Tertiary amines generally enter the brain more readily than quaternary compounds.
Sweat glands receive sympathetic cholinergic fibres.
Predict the organ response|M₃ activation normally raises intracellular calcium through Gq signalling. Blockade reduces gland secretion and detrusor contraction. The same mechanism that relieves bladder urgency can worsen incomplete emptying in someone with outlet obstruction.
Why little vascular effect?|Many vessels have endothelial muscarinic receptors but little resting parasympathetic innervation. Blocking these receptors usually produces less direct change in vascular tone than blocking sympathetic α₁ receptors.
Targeting by delivery|Inhaled ipratropium concentrates the effect in airways and reduces vagal bronchoconstriction. Its low lipid solubility also restricts central exposure. Aerosol reaching the eye can still cause local pupil dilation.
Count the combined burden|A bladder drug, a sedating antihistamine and a tricyclic antidepressant can together cause confusion, constipation and blurred vision.

atropine
Atropine competes with acetylcholine at muscarinic receptors.
In poisoning, clearing airway secretions is a key sign of response.
Muscle weakness can persist after the lungs sound clearer.
Read a poisoning vignette|A wet chest, pinpoint pupils, diarrhoea and fasciculations suggest excess acetylcholine. Bronchial secretion and bronchoconstriction arise through muscarinic receptors. Fasciculations reflect nicotinic transmission at the motor end plate.
Separate the antidote roles|Atropine shields effector receptors while excess acetylcholine remains. An oxime may restore inhibited acetylcholinesterase before ageing in selected organophosphate exposures. Ventilatory support can be lifesaving regardless of antidote response.
Recognise excessive blockade|Hot dry skin, dilated pupils, urinary retention, tachycardia and disorientation form an antimuscarinic pattern. Dryness helps distinguish it from sympathetic stimulant toxicity, which commonly causes sweating.
Explain a cardiac limitation|Removing vagal restraint has little effect on a conduction lesion far below the AV node. Severe distal block may require pacing.

gram-positive
Species, infection site and susceptibility determine the value of Gram-positive coverage.
MSSA and MRSA differ in susceptibility to standard antistaphylococcal penicillins.
Vancomycin relies on access to the exposed cell wall precursor.
Two routes to resistance|A staphylococcal penicillinase hydrolyses susceptible β-lactams. A penicillinase-resistant agent such as cloxacillin can overcome that mechanism. The altered binding protein PBP2a in MRSA retains cross-linking activity despite exposure to most β-lactams.
Why binding matters|Some resistant enterococci replace the terminal D-Ala-D-Ala with D-Ala-D-Lac. The change weakens vancomycin binding and allows wall synthesis to continue. Gram-negative outer membranes also restrict entry of the bulky glycopeptide.
Interpret a culture|When a blood isolate proves to be MSSA, a suitable antistaphylococcal β-lactam such as cefazolin is generally preferred over continuing empirical vancomycin. Look for an infected device or abscess that also needs source control.

antidepressants
Transporter inhibition begins quickly, while functional recovery takes longer.
Off-target receptor actions explain many differences in tolerability.
Clonus and hyperreflexia are important clues to serotonin toxicity.
Match the symptom to the drug|A sedating antidepressant may help when depression includes insomnia and low appetite, yet daytime sedation and weight gain may be costly. Document baseline sleep, appetite and sexual function so later changes can be interpreted.
Explain a bleeding interaction|Platelets acquire serotonin through uptake from plasma. SSRI exposure gradually reduces platelet serotonin stores and can impair aggregation. Concurrent NSAID use adds gastrointestinal mucosal injury and increases bleeding risk.
Recognise an emergency|A new serotonergic combination followed by agitation, sweating, diarrhoea, tremor and inducible clonus warrants urgent assessment. Check recently added analgesics such as tramadol as well as antidepressants.
Withdrawal or relapse?|Dizziness, electric-shock sensations and nausea soon after sudden interruption suggest discontinuation symptoms. A shorter elimination half-life generally increases this risk.

bipolar
Choose treatment by current episode and previous response.
Lithium follows sodium handling in the kidney.
Toxicity assessment combines symptoms, sampling time and renal function.
Why levels change|Volume depletion increases proximal sodium reclamation. More filtered lithium is reabsorbed alongside sodium, so a previously stable dose can become toxic during an illness with fluid loss. Reduced glomerular filtration further limits clearance.
Explain excessive thirst|Lithium can impair collecting-duct responsiveness to vasopressin. Dilute urine and compensatory thirst suggest nephrogenic diabetes insipidus. Restricted access to water can then aggravate dehydration and lithium accumulation.
Distinguish tremors|A fine postural tremor may occur at therapeutic exposure. New coarse shaking with slurred speech or an unsteady gait raises concern for neurological toxicity and requires urgent evaluation.
Why phase matters|Lamotrigine needs gradual titration to reduce the risk of serious rash. Its value in depressive relapse prevention does not translate into rapid control of acute mania.

antipsychotics
D₂ blockade has different consequences in motor, endocrine and limbic pathways.
The timing and pattern of abnormal movements guide the differential diagnosis.
Fever and widespread rigidity demand emergency assessment.
Hours to days|Painful neck twisting, jaw spasm or sustained upward eye deviation soon after exposure suggests acute dystonia. Laryngeal involvement threatens the airway. Emergency treatment may include a parenteral antimuscarinic such as benztropine.
Days to weeks|Akathisia combines distressing inner restlessness with movement. Mistaking pacing for worsening psychosis and escalating the dose may aggravate it. Slowness with rigidity and reduced arm swing instead suggests drug-induced parkinsonism.
Months to years|Repeated tongue protrusion, chewing or lip movements after prolonged exposure suggest tardive dyskinesia. Antimuscarinics may worsen this syndrome. Specialist review can include a VMAT2 inhibitor.
Beyond movement|Olanzapine has substantial weight and metabolic liabilities. Comparing agents requires assessment of diabetes risk alongside motor symptoms, prolactin effects and previous response.

anxiety
Time to relief and durability of benefit are separate treatment goals.
Benzodiazepines need endogenous GABA to enhance inhibition.
Physical dependence can arise during prescribed use.
Link receptor to behaviour|Benzodiazepines bind at an allosteric site on susceptible GABA-A receptors. Enhanced inhibitory signalling in limbic circuits reduces anxiety, while effects in other circuits impair memory formation, coordination and alertness.
Choose by context|A musician troubled mainly by tremor and palpitations has a different target from a student with pervasive worry, avoidance and poor sleep for months. Peripheral β blockade addresses physical symptoms, while persistent anxiety needs a broader treatment plan.
Metabolic distinction|Diazepam undergoes oxidation and generates active metabolites. Lorazepam mainly undergoes glucuronidation to an inactive conjugate. This difference matters when oxidative metabolism is impaired, although sedation remains possible with either drug.
Rebound symptoms|Anxiety emerging between doses can reflect falling drug concentrations. Abrupt cessation after sustained use can cause severe withdrawal, including seizures.

obesity
Compare treatments by site of action, sustained benefit and adverse effects.
Appetite suppression and reduced intestinal fat absorption are distinct mechanisms.
Assess metabolic health and physical function alongside weight.
Central sympathetic effect|Increasing noradrenergic signalling can reduce hunger, yet the same pharmacology can disturb sleep and raise pulse or blood pressure. Extra stimulant exposure can increase toxicity even when appetite suppression has diminished.
Gut enzyme inhibition|Orlistat inhibits gastric and pancreatic lipases, so less dietary triglyceride becomes absorbable fatty acids and monoglycerides. Unabsorbed fat explains oily stools and urgency. Reduced absorption of fat-soluble vitamins is another consideration.
Incretin signalling|Semaglutide activates GLP-1 receptors, increasing satiety and reducing energy intake. Delayed gastric emptying contributes to early fullness. Nausea, vomiting and gallbladder complications influence suitability.
Read the evidence|Compare the proportion achieving a meaningful change with the control group, follow-up duration and withdrawals due to adverse events. Short-term appetite ratings alone cannot establish durable benefit.

general
Blood–gas solubility helps predict inhaled induction speed.
Minimum alveolar concentration (MAC) measures potency for immobility.
Unconsciousness, analgesia and paralysis have different pharmacological targets.
Explain uptake|A highly blood-soluble agent dissolves in a large blood reservoir before its partial pressure rises appreciably. With a less soluble agent such as sevoflurane, alveolar and brain partial pressures rise more quickly under comparable conditions.
Interpret MAC|At one atmosphere, one MAC prevents movement in response to a standard surgical incision in half of subjects. A lower MAC indicates greater potency. This endpoint alone cannot establish amnesia or adequate pain control.
Why an IV bolus wears off|Highly perfused brain tissue receives thiopental rapidly. Redistribution into muscle lowers the brain concentration before most drug has been metabolised. Repeated administration fills peripheral stores and can prolong recovery.
Spot the crisis|An unexplained rise in expired carbon dioxide with tachycardia and rigidity during volatile anaesthesia suggests malignant hyperthermia. Fever may appear later.

local
Local anaesthetics bind most readily to open or inactivated sodium channels.
Tissue pH influences how much drug crosses the axonal membrane.
Loss of pain sensation can precede loss of motor function.
Predict onset|Most local anaesthetics are weak bases. At the same tissue pH, a lower pKa generally provides more uncharged molecules for membrane diffusion. Acidification increases the charged fraction outside the nerve, slowing access to the internal binding site.
Explain use dependence|Rapidly firing axons cycle more often through susceptible channel states and allow less time for drug dissociation. This creates cumulative block during a train of impulses. Fibre size, myelination and position in the nerve also affect sensitivity.
Compare clearance|Plasma cholinesterases hydrolyse many ester agents. Most amides depend substantially on hepatic metabolism. Low liver blood flow can reduce lignocaine clearance, particularly during prolonged administration.
Clinical distinction|A patient may feel pressure despite an effective pain block. Sharp pain warrants reassessment of anaesthetic coverage.

premedication
Select each premedication for a specific perioperative risk.
Anterograde amnesia prevents new memory formation but leaves pain transmission possible.
Sedative and opioid effects on breathing can reinforce one another.
Compare antisecretory agents|Glycopyrrolate carries a permanent charge and enters the brain poorly. It can reduce salivation with fewer central effects than atropine. Neither reliably protects against aspiration of gastric contents.
Separate volume from acidity|A nonparticulate antacid neutralises acid already present. An H₂ antagonist suppresses further acid secretion. Metoclopramide promotes gastric emptying in suitable patients, but mechanical obstruction precludes this strategy.
Antiemetic reasoning|Ondansetron blocks 5-HT₃ signalling in vagal afferents and brainstem pathways. A history of postoperative vomiting raises the value of prophylaxis. Check concurrent QT-prolonging drugs and electrolyte abnormalities.
Predict recovery|A frail patient with obstructive sleep apnoea may lose upper airway tone after sedation. Residual opioids also blunt ventilatory responses to carbon dioxide, increasing postoperative monitoring needs.

hypnotics
Benzodiazepines increase opening frequency. Barbiturates prolong opening duration.
A shorter half-life can reduce residual sedation but favour rebound symptoms.
Sleep quality includes next-day function and continuity as well as sleep duration.
Why safety margins differ|At usual exposure benzodiazepine action depends on available GABA. Barbiturates at high concentrations can open channels directly. This helps explain their progression from hypnosis to profound respiratory depression in overdose.
Match timing to symptoms|A rapidly cleared hypnotic may shorten the time taken to fall asleep while leaving early morning awakening unchanged. Slower elimination can prolong sleep yet impair reaction time the following morning.
Flumazenil limitation|Flumazenil competes at the benzodiazepine recognition site. It cannot reverse barbiturate intoxication and may precipitate seizures after chronic benzodiazepine exposure or mixed overdose. Its use requires careful clinical selection.
Interpret a sleep history|Loud snoring, witnessed pauses and daytime sleepiness point toward sleep-disordered breathing. Simply increasing sedation can aggravate airway obstruction.

opioids
μ-receptor signalling reduces nociceptive transmission and ventilatory drive.
Tolerance develops unevenly across opioid effects.
Recurrent respiratory depression is possible after initial naloxone response.
Locate the analgesia|At spinal dorsal horn terminals, reduced calcium entry limits release of glutamate and substance P. Postsynaptic hyperpolarisation also reduces transmission. Supraspinal actions recruit descending pathways that dampen pain signalling.
Connect gut and pupil|Enteric μ activation reduces propulsive motility and increases sphincter tone. Central activation of parasympathetic pathways constricts the pupil. Constipation and miosis often persist after tolerance develops to some sedating effects.
Compare affinity and efficacy|Buprenorphine binds tightly but activates μ receptors less fully than morphine. If it replaces a full agonist while substantial receptor stimulation is still needed, net signalling falls and withdrawal can begin.
Explain observation|Naloxone can leave receptors while a longer-acting opioid remains present. Reassess respiratory depth and rate repeatedly, even after the person initially wakes.

nonopioids
Fever involves a raised hypothalamic set point.
Aspirin irreversibly suppresses platelet thromboxane production.
Early wellbeing cannot exclude significant paracetamol poisoning.
Fever versus hyperthermia|In infection, inflammatory cytokines promote hypothalamic prostaglandin synthesis. Lowering the set point permits sweating and skin vasodilation. Heat stroke involves failed heat balance and requires emergency cooling even when antipyretics are available.
Duration of aspirin action|Platelets lack nuclei and cannot adequately replace acetylated cyclooxygenase. The effect therefore outlasts circulating aspirin and fades as new platelets enter circulation. Ibuprofen binding is reversible.
Renal consequence|During volume depletion, local prostaglandins help maintain afferent arteriolar dilation. NSAIDs remove this protection and can lower glomerular filtration, especially with a diuretic and a renin–angiotensin system blocker.
Toxic metabolite|A small fraction of paracetamol undergoes oxidative metabolism. When glutathione reserves fall, reactive NAPQI binds cellular proteins and damages centrilobular hepatocytes. Urgent evaluation should precede symptoms.

alcohol
Ethanol metabolism raises the hepatic NADH to NAD⁺ ratio.
Withdrawal reflects compensatory excitation unmasked by falling alcohol exposure.
Acute withdrawal management and long-term relapse prevention have different aims.
Explain fasting hypoglycaemia|Excess NADH favours pyruvate conversion to lactate and oxaloacetate conversion to malate. This limits gluconeogenesis. Someone who has eaten little and depleted hepatic glycogen is particularly vulnerable.
Why withdrawal is dangerous|With persistent exposure, neural circuits compensate for enhanced inhibition and reduced glutamatergic excitation. A sudden fall in alcohol exposure can reveal tremor, sweating and tachycardia, progressing in severe cases to seizures or delirium.
Compare relapse medicines|Naltrexone blocks opioid-mediated reward and can reduce heavy drinking. Current opioid dependence creates a risk of precipitated withdrawal. Acamprosate supports abstinence and depends on renal clearance. Disulfiram relies on anticipation of an unpleasant reaction.
Interpret apparent tolerance|Less obvious impairment at a given concentration does not protect against aspiration, trauma or chronic organ injury.

dopamine
Dopamine replacement improves bradykinesia and rigidity.
Levodopa reaches the brain through an amino acid carrier.
Carbidopa preserves peripheral levodopa for central conversion.
Understand the circuit|Striatal dopamine normally favours movement by facilitating the direct pathway through D₁ receptors and restraining the indirect pathway through D₂ receptors. Dopamine loss increases inhibitory output from the basal ganglia to the thalamus, making movement harder to initiate.
Explain a delayed response|Levodopa is absorbed mainly in the proximal small intestine. Delayed gastric emptying postpones absorption. Large neutral amino acids from food can also compete for transport into the brain, adding variability to a previously predictable response.
Peripheral versus central toxicity|Carbidopa limits dopamine formation outside the brain. It can reduce nausea while leaving hallucinations and involuntary movements possible because central dopamine formation continues.
Medication conflict|A central D₂ antagonist such as metoclopramide can worsen parkinsonian symptoms. A new prescription for nausea may explain deterioration despite unchanged levodopa dosing.

adjuncts
Match the adjunct to the timing and type of disability.
COMT inhibition extends levodopa exposure. MAO-B inhibition slows dopamine breakdown.
New compulsive behaviour may be a dopamine agonist adverse effect.
Read the diary|A predictable return of stiffness before each dose suggests short duration of benefit. A long wait for benefit after breakfast suggests delayed absorption. Irregular writhing movements during best mobility suggest excess peak stimulation. These patterns require different reviews.
Compare enzyme locations|Entacapone acts mainly outside the brain. Tolcapone inhibits COMT both centrally and peripherally but carries serious hepatic risk. Rasagiline acts on a separate enzyme that metabolises dopamine within the brain.
Direct receptor stimulation|A dopamine agonist bypasses the need for conversion from a precursor. Effects outside motor circuits can include gambling, compulsive shopping and sudden sleep episodes. Family observations may uncover changes the patient has missed.
Renal clue|New confusion or hallucinations after declining kidney function should prompt review of renally eliminated drugs such as amantadine.

antiepileptics
Classify seizure onset before choosing a maintenance drug.
Pure typical absence and mixed generalised syndromes require different coverage.
Protein binding and metabolic saturation complicate phenytoin monitoring.
Follow the history|A brief stereotyped sensory warning followed by unilateral jerking and then bilateral convulsions suggests focal onset. Morning arm jerks with sudden dropping of objects raise suspicion of a generalised myoclonic syndrome and change drug selection.
Link the network to the target|Thalamocortical oscillations contribute to typical absence seizures. Ethosuximide reduces low-threshold calcium currents involved in burst firing, but it does not provide reliable protection against generalised tonic-clonic seizures.
Explain a concentration jump|As phenytoin-metabolising enzymes approach capacity, clearance falls relative to concentration. A small increase in maintenance exposure can produce disproportionate nystagmus and ataxia. A free concentration can clarify symptoms when albumin is low.
Check for induction|Carbamazepine accelerates its own metabolism and can reduce exposure to other medicines, including several hormonal contraceptives. Review interactions before attributing recurrence to disease progression.

valproate
Several complementary mechanisms contribute to broad seizure coverage.
Protein binding is concentration dependent.
Reproductive risk assessment is essential before initiation and throughout treatment.
Why a broad spectrum matters|A patient with brief staring spells, morning myoclonus and generalised convulsions needs coverage across several seizure networks. Valproate has activity across these types, but pregnancy-related harms and local prescribing restrictions can make alternatives preferable.
Interpret the laboratory result|As albumin binding sites become occupied, a larger fraction circulates unbound. Hypoalbuminaemia can also raise the active fraction. A seemingly acceptable total concentration may coexist with toxicity, so consider symptoms and free levels when available.
Important interaction|Valproate inhibits lamotrigine glucuronidation, slowing clearance and increasing exposure. Combined use requires a specific slow titration plan because rapid escalation can increase serious rash risk.
Unexpected drowsiness|Vomiting, confusion or deteriorating consciousness warrants urgent assessment for hyperammonaemic encephalopathy. Liver enzymes may remain normal, so ammonia measurement can add important information.

status
Five minutes of continuing convulsions is an emergency treatment threshold.
Recurrent seizures without recovery also qualify.
Treat the seizure and investigate the precipitating cause in parallel.
Why time matters|Sustained seizure activity increases metabolic demand and can impair oxygenation. Changes in surface GABA-A receptor availability during prolonged seizures may reduce benzodiazepine responsiveness. Delayed treatment can make control harder.
Route versus onset|An IV drug acts rapidly once delivered, but establishing access can consume critical time. A suitable non-IV rescue route can shorten the interval to actual treatment. Include doses already given before arrival when assessing cumulative sedation.
Choose the next agent|Levetiracetam has relatively few pharmacokinetic interactions. Fosphenytoin requires cardiovascular monitoring. Severe hepatic disease and reproductive considerations influence valproate selection. Follow the applicable emergency protocol.
When shaking stops|Persistent impaired consciousness can reflect a postictal state, sedative exposure, a metabolic disturbance or continuing nonconvulsive seizures. Recheck ventilation and glucose and seek urgent EEG assessment when appropriate.

analeptics
Effective breathing requires respiratory drive, a patent airway and functioning muscles.
Naloxone targets opioid receptors. Doxapram stimulates respiratory drive.
A rapid shallow pattern may provide very little alveolar ventilation.
Use the equation|Alveolar ventilation = respiratory rate × (tidal volume − dead space per breath). When tidal volume approaches dead space, most movement of air fails to refresh gas in the alveoli.
Localise the failure|A patient with residual neuromuscular blockade may have intact central drive but weak respiratory muscles. Increasing chemical stimulation cannot restore motor transmission. Mechanical obstruction likewise requires airway intervention.
Read the monitors|Supplemental oxygen can keep oxygen saturation relatively high while carbon dioxide accumulates. Respiratory effort, chest expansion, capnography and blood gases provide additional information about effective ventilation.
A distinct indication|Caffeine citrate antagonises adenosine receptors and increases respiratory drive in apnoea of prematurity under neonatal supervision. This specialised role cannot be extrapolated to routine treatment of sedative overdose.
`].map(e=>e.trim()).join(`

`)),P=M(`sources
From molecule to medicine
Ch. 1 · p. 1
Penicillium fermentation → isolate a penicillin → obtain the core nucleus → attach a new side chain → semisynthetic amoxicillin
A drug modifies biological function. A medicine is a preparation used to prevent, diagnose or treat disease, formulated for a particular route and dose.
Natural|Morphine is an opium alkaloid. Purification and standardisation reduce variability.
Synthetic|Paracetamol is made by chemical synthesis, permitting reproducible large-scale manufacture.
Biological|Recombinant insulin uses engineered cells. Protein degradation limits oral delivery.

routes
Choosing a route
Ch. 1 · pp. 1–14
Swallow a conventional tablet → drug dissolves → intestinal absorption → portal blood and hepatic first pass → systemic circulation
Oral|Paracetamol tablets are convenient, cheap and suitable for self-use. Food, vomiting, gut disease and first-pass loss make exposure variable.
Sublingual|Glyceryl trinitrate enters systemic veins rapidly and avoids initial hepatic extraction. Only small, potent doses fit.
Rectal|Diazepam can be given when swallowing fails. Absorption varies and hepatic bypass is partial.
Intravenous|Immediate systemic delivery, bioavailability 100%, precise titration. Rapid toxicity is hard to reverse. Requires sterile access and risks phlebitis.
IM / SC|Depot antipsychotics release slowly from muscle. Insulin absorbs from subcutaneous tissue. Pain, infection and poor perfusion limit both.
Other|Inhaled salbutamol targets airways. Topical hydrocortisone targets skin. Transdermal nicotine provides sustained systemic delivery.
Injections bypass gastrointestinal degradation and allow treatment in unconscious patients. Consider bleeding risk before IM injection and avoid oral administration with an unprotected airway.

disposition
Disposition and elimination kinetics
Chs. 2–3 · pp. 15–44
Absorption → plasma and tissue distribution → metabolism → renal or biliary excretion
First order|A constant fraction disappears per unit time. Rate = k × concentration. Half-life is constant. Most drugs follow this within the therapeutic range.
Zero order|Saturated pathways eliminate a nearly fixed amount per unit time. Half-life changes with concentration. Examples include ethanol at usual intoxicating levels and high-dose salicylate.
Example|Starting at 100 mg, 50% removal per hour leaves 50 then 25 mg. Fixed removal of 30 mg per hour leaves 70 then 40 mg.
Filtration acts on free drug. Active secretion and passive tubular reabsorption modify renal clearance.
Loading dose depends on target concentration × apparent volume of distribution ÷ bioavailability. Maintenance rate depends on target concentration × clearance ÷ bioavailability.
Reduced renal clearance prolongs half-life and increases accumulation. Review renal function, lower maintenance exposure or extend the interval as appropriate. Protein binding changes can make total levels misleading.

monitoring
Therapeutic drug monitoring
Chs. 3, 5, 7
Confirm indication → record dose and sampling time → assay → compare with response and toxicity → reassess
Useful for narrow therapeutic windows, unexplained toxicity, adherence questions or unpredictable clearance. Examples include lithium, phenytoin and aminoglycosides.
Separate plasma or serum as specified. Calibrated immunoassays use antibody binding. Chromatography separates analytes before detection. Run controls and check units.
A trough is sampled just before a dose when indicated. Steady state often takes four to five half-lives. Suspected poisoning needs urgent assessment without waiting for steady state.
Check albumin, kidney function, interacting drugs and time since last dose. Follow trends under comparable conditions. Clinical toxicity can occur within a reported range.
After pesticide exposure, red cell acetylcholinesterase better reflects synaptic inhibition than plasma butyrylcholinesterase. Compare serial activity with baseline where available. Treat clinical findings urgently.

metabolism
Biotransformation and CYP enzymes
Chs. 3 and 71 · pp. 28, 987
Lipid-soluble parent → functionalisation or conjugation → usually more polar product → easier elimination
Phase I|Oxidation, reduction or hydrolysis exposes a functional group. Hepatic microsomal CYP enzymes mediate many oxidations.
Phase II|Glucuronidation, acetylation, sulfation and glutathione conjugation can occur directly without phase I.
Inactivation|Lidocaine undergoes extensive hepatic metabolism, limiting oral availability for systemic antiarrhythmic action.
Activation|Enalapril is hydrolysed to enalaprilat. Codeine forms morphine via CYP2D6. Diazepam yields longer-lived active metabolites.
Toxic products|Paracetamol forms some NAPQI. Glutathione normally detoxifies it. Excess formation with depleted stores injures hepatocytes.
Inducers|Rifampicin, carbamazepine, phenytoin and phenobarbital increase enzyme capacity over days. Rifampicin can lower hormonal contraceptive exposure and efficacy.
Inhibitors|Clarithromycin, erythromycin, ketoconazole and cimetidine inhibit selected enzymes. Reduced clearance may rapidly raise substrate toxicity.
Predict the effect separately for active parent and active metabolite. Inducing clearance usually weakens an active parent, while blocking prodrug activation can cause treatment failure.

interactions
Predict an interaction
Ch. 71 · p. 987
Fluconazole inhibits CYP2C9 → slower S-warfarin clearance → INR may rise → greater bleeding risk
Pharmaceutical|Incompatible drugs precipitate or degrade before reaching the patient. Check IV compatibility.
Pharmacokinetic|Calcium chelates tetracycline in the gut. Enzyme induction reduces exposure to many substrates. Inhibiting renal secretion can prolong exposure.
Pharmacodynamic|Opioids and benzodiazepines add respiratory depression. NSAIDs and anticoagulants increase bleeding by different mechanisms.
Reconcile prescriptions, nonprescription drugs and supplements. Check recent starts and stops, choose alternatives where possible and specify monitoring for both toxicity and loss of effect.

receptors
Pharmacodynamics and drug targets
Ch. 4 · pp. 45–70
Drug binds target → signal changes → cellular response → organ effect
Pharmacodynamics describes what a drug does to the body, including mechanism and the relation between concentration and effect.
Receptors|Salbutamol stimulates β₂ receptors. Atropine competitively blocks muscarinic receptors.
Enzymes|Aspirin irreversibly acetylates cyclooxygenase. Enalaprilat inhibits ACE.
Ion channels|Lidocaine blocks voltage-gated sodium channels. Amlodipine blocks L-type calcium channels.
Transporters|Fluoxetine inhibits serotonin reuptake. Furosemide inhibits the Na/K/2Cl cotransporter.
Physical or chemical actions|Mannitol retains tubular water by osmosis. Antacids neutralise gastric acid without receptor binding.

response
Dose–response and physiological antagonism
Ch. 4 · p. 45
Atropine competes with acetylcholine → less muscarinic activation at a fixed agonist dose → more agonist needed for the same response → rightward curve shift
Potency|A lower EC50 means less drug is needed for half-maximal effect. A right shift means reduced potency.
Efficacy|The maximum effect is Emax. A partial agonist produces less maximal response than a full agonist in the same system.
Competitive antagonism|Reversible competition at one receptor typically shifts the agonist curve right with preserved maximum.
Physiological antagonism|Two agonists at different receptors produce opposite effects on one function. Histamine contracts bronchi through H1 while adrenaline relaxes them through β₂. Insulin lowers glucose while glucagon raises it.
Functional opposition requires no displacement. Its magnitude depends on tissue reserve and baseline tone. A parallel shift is not implied.
Age, receptor desensitisation, disease and genetic variants can change sensitivity or maximal response. Reduced clearance changes exposure at a given dose even if receptor sensitivity is unchanged.

reactions
Adverse drug reactions
Chs. 5–6 · pp. 71, 92
Insulin effect exceeds current need → blood glucose falls → sweating and tremor → possible confusion or loss of consciousness
An ADR is a harmful, unintended response at doses normally used for prevention, diagnosis or treatment. Iatrogenic disease is illness caused by medical intervention.
A · augmented|Predictable and dose related. Insulin causes hypoglycaemia and warfarin causes bleeding.
B · bizarre|Unpredictable from ordinary pharmacology. Examples include penicillin anaphylaxis and haemolysis after primaquine in G6PD deficiency.
C / D|Chronic exposure can suppress the adrenal axis with steroids. Delayed harm includes fetal malformation from teratogen exposure.
E / F|End-of-use reactions include clonidine rebound hypertension. Failure includes reduced contraceptive efficacy during enzyme induction.
Allergy involves immunity. Idiosyncrasy denotes unusual individual susceptibility. Document agent, timing, phenotype and severity. Assess alternative causes, manage harm and report suspected reactions.
Pregnancy requires balancing untreated disease against fetal and maternal risks. Check gestational age, placental transfer and current safety data. Prefer established options, avoid unnecessary combinations and use effective minimum exposure. Review essential therapy before changing it.

toxicity
Recognising toxicity
Chs. 5–6, 8
Excess intake or impaired elimination → excessive target effect or organ damage → clinical syndrome
Assess airway, breathing, circulation, temperature, ECG and glucose. Establish timing, formulation and co-exposures. Seek emergency toxicology advice.
For antimuscarinic delirium look for dry flushed skin, enlarged pupils, tachycardia, urinary retention and hyperthermia. Stop exposure, support ventilation, cool and monitor.
Severe agitation or seizures may require monitored benzodiazepines. Specialist use of physostigmine is limited to selected pure antimuscarinic syndromes after ECG assessment. Avoid in suspected tricyclic poisoning or conduction block.

genetics
Pharmacogenetic susceptibility
Chs. 4, 6, 25, 30, 61
Low CYP2D6 activity → less codeine converted to morphine → weak analgesia despite the usual dose
G6PD deficiency|Reduced antioxidant defence makes erythrocytes susceptible to oxidant haemolysis with primaquine. Check enzyme activity before radical cure.
CYP2C9|Reduced function decreases phenytoin clearance. Saturable metabolism amplifies toxicity. Monitor nystagmus, ataxia and levels.
HLA-B*15:02|Increased severe cutaneous reaction risk with carbamazepine and phenytoin. Consider ancestry, testing guidance and alternatives.
BCHE variants|Slow plasma hydrolysis of succinylcholine can prolong paralysis and apnoea. Maintain sedation and ventilation until recovery.
NAT2|Slow acetylation increases isoniazid exposure and neuropathy risk. CYP2D6 variation alters codeine activation and analgesia.

dependence
Tolerance, dependence and withdrawal
Chs. 6, 28, 29, 34
Repeated exposure → compensatory adaptation → withdrawal after abrupt cessation
Tolerance means less response to the same exposure. Physical dependence produces withdrawal. Compulsive use despite harm is a separate behavioural disorder.
Opioids|Yawning, lacrimation, mydriasis, cramps and diarrhoea. Address dehydration, craving and relapse risk.
Alcohol or sedatives|Tremor, autonomic overactivity, seizures or delirium can be life-threatening. Arrange monitored withdrawal and individualised tapering where relevant.
Nicotine|Irritability, craving, sleep disturbance and appetite change. Behavioural support improves cessation.
Prevent complications, relieve symptoms, maintain engagement and plan long-term care. Reduced opioid tolerance after abstinence increases overdose risk.

essential
Essential medicines
Ch. 5 · p. 71
Identify a priority illness → compare benefits and harms → assess cost and feasibility → list suitable formulations → track availability
Essential medicines meet priority health needs and should be continuously available in appropriate dosage forms, assured quality and affordable quantities.
Selection weighs disease burden, comparative benefit, safety, feasibility and cost-effectiveness. Use generic names and align the list with standard treatment guidance.
A limited evidence-based list simplifies procurement, quality control, training, stock management and equitable access.
Update for changing resistance, evidence and local needs. A population list informs a personal formulary but each prescription still requires patient-specific checks.

selection
Choosing a personal drug
Chs. 5 and 50
Define the problem and goal → compare drug classes → choose a prototype → verify individual suitability → review outcome
Efficacy|Compare clinically meaningful outcomes, evidence quality and time to benefit against a relevant alternative.
Safety|Check allergies, pregnancy, age, renal and hepatic function, interactions and predictable adverse reactions.
Suitability|Check route, dosing frequency, adherence, available formulations and monitoring capacity.
Cost|Compare total course, administration, tests and management of harms.
A P-drug is a prescriber’s preselected option for a defined indication. Recheck it for every patient. Challenge advertising with absolute risk differences, trial population, comparator, withdrawals and funding.

prescribing
Write a safe prescription
Ch. 5 · p. 71
Confirm indication and allergies → verify drug and dose → specify route and schedule → check total quantity → arrange review
Identify patient, date, age and relevant weight. Confirm diagnosis, indication, allergy history and current medicines.
Specify generic name, strength, dosage form, dose with unambiguous units, route, frequency, duration and total quantity. Include a maximum for as-needed medicines.
Use a leading zero for fractions, omit trailing zeros and avoid ambiguous abbreviations. Check duplication, contraindications and organ function.
Provide directions, review date, prescriber identity, registration details and signature according to local requirements.

counselling
Close the communication loop
Ch. 5 · p. 71
Demonstrate inhaler use → ask for a return demonstration → correct technique → repeat until confident
Explain purpose, expected onset, method, duration and condition-specific precautions in accessible language.
Demonstrate technique, discuss likely adverse effects, urgent warning signs, storage and medicine-specific missed-dose instructions.
Ask for teach-back. Agree on follow-up, what to monitor and when to seek help.

antimicrobials
Antibacterials by site of action
Chs. 50–55 · pp. 739–814
Macrolide binds the 50S subunit → ribosomal translocation slows → protein synthesis falls → bacterial growth slows
Cell wall|Penicillins and cephalosporins inhibit transpeptidation. Vancomycin binds D-Ala-D-Ala on peptidoglycan precursors.
Membrane|Polymyxins disrupt Gram-negative membranes. Daptomycin depolarises susceptible Gram-positive membranes.
30S ribosome|Tetracyclines prevent aminoacyl-tRNA entry. Aminoglycosides cause misreading and disturb initiation.
50S ribosome|Macrolides interfere with translocation. Chloramphenicol inhibits peptidyl transferase. Linezolid impairs initiation.
Nucleic acids|Fluoroquinolones inhibit DNA gyrase and topoisomerase IV. Rifampicin inhibits bacterial RNA polymerase.
Folate pathway|Sulfonamides compete with PABA. Trimethoprim inhibits bacterial dihydrofolate reductase.
Distinguish the biochemical target from clinical spectrum. Penetration, resistance and growth state determine whether target inhibition is achieved.

stewardship
Empirical therapy and superinfection
Ch. 50 · p. 739
Identify site and severity → obtain appropriate cultures without delaying urgent care → empirical coverage → review susceptibility and response → narrow or stop
Consider local resistance, prior antibiotics, hospital exposure, immune status, allergy phenotype, pregnancy, age, renal and hepatic function and interacting medicines.
Check tissue penetration, route, exposure and source control. Review culture quality, clinical improvement, opportunities for oral therapy and shortest effective duration.
Superinfection is a new infection emerging during treatment as susceptible normal flora are suppressed and resistant organisms proliferate. Risk rises with prolonged broad-spectrum exposure and immunosuppression.
Examples include oral or vaginal candidiasis and C. difficile colitis. Reassess the original indication, identify the new pathogen and manage specifically. Persistent original infection alone is treatment failure.

sulfonamides
Sequential folate blockade
Ch. 51 · p. 755
Sulfonamide competes with PABA → less dihydrofolate formed → trimethoprim limits conversion to tetrahydrofolate → nucleotide synthesis falls
Sulfadiazine|Used with pyrimethamine in toxoplasmosis. Resistance limits single-agent systemic use.
Silver sulfadiazine|Topical antimicrobial for selected burns. Assess wound healing and local protocols.
Cotrimoxazole|Sulfamethoxazole plus trimethoprim produces synergistic blockade. Uses include Pneumocystis pneumonia and selected susceptible urinary infections.
Watch for rash, severe mucocutaneous reactions, crystalluria and G6PD-related haemolysis. Trimethoprim adds hyperkalaemia and marrow toxicity. Check neonatal, pregnancy, renal and interaction risks.

gram-negative
Gram-negative coverage
Chs. 50–55
Loss of an outer membrane porin → less antibiotic enters → lower exposure at its target → reduced susceptibility
The outer membrane limits entry, efflux lowers intracellular exposure and beta-lactamases destroy susceptible drugs. Species and local susceptibility matter.
Enterobacterales|Ceftriaxone covers many susceptible isolates but ESBL production can defeat it. Aminoglycosides act at 30S and risk renal and auditory injury.
Pseudomonas|Potential options include piperacillin–tazobactam, ceftazidime, cefepime and meropenem if susceptible. Ceftriaxone and ertapenem lack reliable activity.
Assess severity, prior isolates, devices, recent hospitalisation and antibiotics. Obtain cultures and address infected devices. Review combination coverage promptly once susceptibilities return.

penicillins
Penicillins and the β-lactam family
Ch. 52 · p. 766
Bind penicillin-binding proteins → inhibit transpeptidation → deficient peptidoglycan cross-links → wall failure and lysis during growth
Natural|Penicillin G for susceptible streptococci and appropriate formulations for syphilis. Oral penicillin V for susceptible streptococcal pharyngitis.
Penicillinase resistant|Cloxacillin or flucloxacillin for susceptible methicillin-sensitive staphylococcal skin and soft tissue infections. Altered PBPs in MRSA defeat these drugs.
Aminopenicillins|Amoxicillin for selected respiratory infections. Ampicillin for susceptible enterococci and Listeria. Clavulanate protects amoxicillin against some beta-lactamases.
Extended spectrum|Piperacillin with tazobactam covers susceptible Pseudomonas and mixed infections including anaerobes.
Other β-lactams|Cephalosporins such as cefazolin, carbapenems such as meropenem and the monobactam aztreonam share a ring and PBP target.
Adverse effects include rash, immediate anaphylaxis, diarrhoea, superinfection, interstitial nephritis, injection pain and seizures with excessive CNS exposure in renal dysfunction.
Clarify the allergy phenotype. Stop the culprit in serious reactions and treat suspected anaphylaxis immediately with IM adrenaline and emergency support. Select alternatives by organism and allergy assessment.

cephalosporins
Cephalosporins by generation
Ch. 52 · p. 766
β-lactam ring binds PBPs → cross-linking fails → bactericidal action
First|Cefazolin for surgical prophylaxis and susceptible MSSA. Cephalexin for selected skin infections. Strong Gram-positive activity.
Second|Cefuroxime adds respiratory Gram-negative coverage. Cefoxitin is a cephamycin with anaerobic activity.
Third|Ceftriaxone or cefotaxime for susceptible bacterial meningitis. Ceftriaxone also treats gonorrhoea. Ceftazidime covers Pseudomonas but is weaker against Gram-positive cocci.
Fourth|Cefepime provides broad coverage including susceptible Pseudomonas in serious hospital infections.
Anti-MRSA|Ceftaroline binds PBP2a and can treat susceptible MRSA skin infections. It does not reliably cover Pseudomonas.
Generations are a guide, not a susceptibility result. Enterococci and Listeria are major gaps. Monitor hypersensitivity, diarrhoea and renal accumulation including cefepime neurotoxicity. Ceftriaxone can cause biliary sludge.

tetracyclines
Tetracyclines · mechanism, indications and toxicity
Ch. 53 · p. 784
Bacterial uptake → reversible binding to 30S → aminoacyl-tRNA excluded from A site → peptide elongation stops → bacteriostasis
Spectrum|Broad activity including intracellular organisms. Efflux and ribosomal protection limit empirical use.
Doxycycline|Useful for rickettsial and chlamydial infections, atypical respiratory pathogens, acne and selected malaria prophylaxis.
Tetracycline|A component of bismuth quadruple therapy for H. pylori.
Mineral binding|Deposition in developing teeth and bone can discolour teeth and affect growth. Avoid routine use during tooth development and pregnancy. Short doxycycline courses have specific exceptions such as rickettsial disease.
Metal ions in antacids, iron or calcium can reduce absorption by chelation. Water and remaining upright reduce pill oesophagitis.
Other effects include nausea, diarrhoea, photosensitivity, candidiasis, hepatic injury at high exposure and vestibular symptoms with minocycline. Degraded tetracycline can cause Fanconi syndrome.

anaerobes
Anaerobic infection
Chs. 50, 52, 55, 62
Low redox potential → metronidazole reduction → reactive intermediates → DNA injury
Metronidazole targets obligate anaerobes but leaves aerobic pathogens uncovered. Mixed intra-abdominal infection may require complementary coverage and drainage.
Selected beta-lactam/inhibitor combinations and carbapenems cover many anaerobes. Check local susceptibility. Aminoglycoside uptake depends on oxygen-linked transport.
Broad spectrum does not imply anaerobic activity. Avoid duplicate anaerobic coverage and review prolonged therapy for neuropathy and microbiome disruption.

antivirals
Herpes versus HIV
Chs. 59–60 · pp. 849, 860
Herpesvirus thymidine kinase forms aciclovir monophosphate → host kinases form the triphosphate → viral DNA polymerase is inhibited → chain elongation stops
Herpes|Aciclovir suppresses active HSV and VZV replication without clearing latency. Renal accumulation can cause crystal nephropathy and neurotoxicity.
HIV reverse transcriptase|Tenofovir and lamivudine inhibit DNA synthesis after activation. Efavirenz acts allosterically.
Integration and maturation|Dolutegravir blocks strand transfer. Protease inhibitors such as darunavir prevent normal viral protein processing.
Combine active agents to suppress replication and reduce selection of resistant variants. Monitor adherence, interactions, viral load, organ function and coinfections.

malaria
Falciparum malaria
Ch. 61 · p. 873
Uncomplicated falciparum malaria → appropriate artemisinin combination → rapid fall in parasite burden → longer-acting partner clears residual parasites
Prophylaxis|Prevent infection or symptomatic disease during travel. Choose by destination resistance, exposure dates, pregnancy and contraindications. Examples include atovaquone–proguanil, doxycycline and mefloquine.
Uncomplicated falciparum|An effective locally recommended artemisinin combination pairs rapid parasite reduction with a longer-acting partner to eliminate survivors. Avoid oral artemisinin monotherapy.
Severe malaria|Reduced consciousness, shock, severe anaemia, acidosis or kidney injury require emergency hospital treatment with parenteral artesunate and supportive care followed by a complete oral course when tolerated.
Confirm species and parasitaemia urgently. Check glucose and organ function. Falciparum lacks dormant hepatic hypnozoites. Radical cure for vivax or ovale raises separate G6PD safety questions.

parasites
Filariasis and visceral leishmaniasis
Chs. 62–63 · pp. 893, 906
Diethylcarbamazine in lymphatic filariasis → microfilariae die → inflammatory response → possible fever and aches
Lymphatic filariasis|Diethylcarbamazine is active against microfilariae and some adult worms. Reactions to dying parasites can cause fever and inflammation. Check for onchocerciasis and high Loa loa burden before treatment.
Population control|Ivermectin, albendazole and diethylcarbamazine combinations depend on local co-endemic infections. Mass administration and individual treatment have different goals.
Kala-azar|Liposomal amphotericin B is important in South Asia. Miltefosine and paromomycin have context-specific roles. Check regional resistance, pregnancy and immune status.
Monitor renal function and electrolytes with amphotericin. Miltefosine carries fetal risk. Assess relapse and complications of visceral infection.

cancer
Methotrexate, rescue and prevention of chemotherapy toxicity
Ch. 64 · p. 915
Methotrexate inhibits dihydrofolate reductase → tetrahydrofolate stores fall → less thymidylate and purine synthesis → impaired DNA replication in S phase
Uses|Antifolate used in selected leukaemias, lymphomas, osteosarcoma and gestational trophoblastic disease. Low-dose immune modulation has separate indications.
Leucovorin|Folinic acid supplies reduced folate downstream of the blocked enzyme. Normal tissues can resume nucleotide synthesis despite DHFR inhibition.
Timing|Protocol-timed rescue after high-dose methotrexate limits mucositis and marrow injury. Premature rescue can reduce tumour killing. Serial methotrexate concentrations and renal function guide duration and intensity.
Renal protection|Hydration and urinary alkalinisation reduce high-dose methotrexate precipitation. Review interacting medicines and delayed clearance urgently.
Combine drugs with different targets and limiting toxicities to reduce resistance. Schedule cycles to allow marrow recovery. Monitor counts, liver and kidney function, mucosa and infection.
Use risk-adapted antiemetics, growth factors where indicated and tumour lysis prevention. Mesna reduces urothelial toxicity of ifosfamide. Discuss fertility preservation and pregnancy risks before therapy.

immunosuppression
Ciclosporin
Ch. 65 · p. 937
Binds cyclophilin → inhibits calcineurin → less NFAT activation → reduced IL-2 transcription → diminished T-cell proliferation
Used to prevent transplant rejection and in selected severe psoriasis or autoimmune disease. It relatively spares marrow compared with many cytotoxic agents.
Dose-limiting nephrotoxicity, hypertension, hyperkalaemia, tremor, gingival enlargement and hypertrichosis are characteristic. Immunosuppression raises infection and malignancy risk.
Monitor drug levels where indicated, kidney function, potassium and blood pressure. CYP3A inhibitors can increase toxicity while inducers may precipitate rejection.

nsaids
NSAIDs and dose-dependent aspirin effects
Ch. 14 · p. 209
Aspirin irreversibly acetylates COX → less prostaglandin and thromboxane synthesis → analgesia, antipyresis and platelet inhibition
Nonselective|Salicylates such as aspirin, propionates such as ibuprofen and naproxen, acetic acid derivatives such as indomethacin and oxicams such as piroxicam.
COX-2 preference|Meloxicam preferentially inhibits COX-2. Celecoxib and etoricoxib are selective agents. Cardiovascular and renal risks remain.
Low aspirin exposure|Platelet thromboxane A₂ falls. Anucleate platelets cannot replace COX, so the effect outlasts plasma drug.
Intermediate exposure|Reduced peripheral sensitisation relieves pain. Reduced hypothalamic PGE₂ lowers fever.
High repeated exposure|Anti-inflammatory action becomes prominent, with greater risk of tinnitus, GI bleeding and metabolic toxicity.
For soft-tissue injury consider local measures and topical NSAIDs. Assess ulcer, anticoagulant, renal, cardiovascular and asthma risks. Avoid aspirin in children with viral illness because of Reye syndrome.

gout
Acute gout versus urate lowering
Ch. 15 · p. 227
Urate crystals → innate immune activation → neutrophil recruitment → painful joint inflammation
NSAIDs|Naproxen reduces prostaglandins. Avoid with major bleeding risk, advanced kidney disease or decompensated heart failure.
Colchicine|Binds tubulin and impairs neutrophil trafficking. Most useful early. Diarrhoea, marrow injury and myopathy limit use. Check renal function and CYP3A/P-gp inhibitors.
Corticosteroids|Oral or intra-articular treatment suppresses inflammation when appropriate. Exclude joint infection before injection. Monitor glucose.
Rest and cool the joint. Exclude septic arthritis. Aspirin is unsuitable as flare therapy. Continue established urate lowering unless a contraindication emerges.
Allopurinol and febuxostat inhibit xanthine oxidase to prevent future attacks. They do not directly relieve acute inflammation.

dmards
Rheumatoid arthritis and low-dose methotrexate
Chs. 15, 64 · pp. 227, 915
Methotrexate metabolites inhibit AICAR transformylase → extracellular adenosine may increase → inflammatory cell activity falls
Symptom relief|NSAIDs and short courses of glucocorticoids reduce symptoms while slower therapies take effect. NSAIDs alone do not prevent erosions.
Conventional DMARDs|Methotrexate, sulfasalazine, hydroxychloroquine and leflunomide. Assess disease activity and functional response.
Biological DMARDs|Etanercept binds TNF as a soluble receptor. Adalimumab and infliximab bind TNF as antibodies. Tocilizumab blocks IL-6 receptors, rituximab targets CD20 and abatacept limits T-cell costimulation.
Targeted synthetic|JAK inhibitors such as tofacitinib interfere with cytokine signalling. Review infection, thrombotic and cardiovascular risk.
Methotrexate for arthritis is normally weekly. Daily dosing errors can be fatal. Folic acid reduces selected adverse effects. Benefit develops over weeks.
Check blood counts and renal and liver function. Toxicities include nausea, ulcers, marrow suppression, hepatotoxicity, pneumonitis and fetal harm. Review trimethoprim interactions.
Screen for relevant infections including TB and hepatitis B before biological treatment, review vaccination and monitor for opportunistic infection.

blockade
Skeletal muscle relaxants
Ch. 25 · p. 373
Dantrolene limits calcium release in skeletal muscle → less sustained contraction → less heat production during malignant hyperthermia
Depolarising|Succinylcholine activates muscle nicotinic receptors. Fasciculations precede flaccid paralysis. Phase I shows little train-of-four fade and is prolonged by anticholinesterases.
Non-depolarising|Pancuronium, vecuronium, rocuronium and atracurium competitively antagonise Nm receptors. Train-of-four fade occurs. Adequate spontaneous recovery permits anticholinesterase reversal.
Central|Baclofen stimulates GABA-B receptors. Tizanidine stimulates central α₂ receptors. Both reduce spasticity.
Direct muscle action|Dantrolene limits calcium release from sarcoplasmic reticulum and treats malignant hyperthermia.
Neuromuscular blockers facilitate intubation, operative relaxation and controlled ventilation. They provide neither unconsciousness nor analgesia. Maintain anaesthesia and ventilation and confirm quantitative recovery before extubation.

succinylcholine
Succinylcholine
Ch. 25 · p. 373
Nm agonism → persistent end-plate depolarisation → voltage-gated Na channels remain inactivated → fasciculation then paralysis
Rapid onset and brief action reflect rapid hydrolysis in plasma by butyrylcholinesterase. Deficiency prolongs apnoea and requires continued ventilation with sedation.
Examples include rapid sequence intubation, brief airway procedures such as rigid laryngoscopy, modified electroconvulsive therapy and emergency relief of refractory laryngospasm under anaesthetic care.
Avoid with susceptibility to malignant hyperthermia or major hyperkalaemia risk, including established major burn injury, denervation and certain myopathies. Upregulated extrajunctional receptors increase potassium release.
Other effects include postoperative myalgia, bradycardia with repeat exposure and transient raised intraocular pressure. Prolonged exposure can produce a phase II block with fade.

pancuronium
Pancuronium
Ch. 25 · p. 373
Competitive Nm antagonism → inadequate end-plate potential → no propagated muscle action potential → flaccid paralysis
A long-acting aminosteroid blocker. It prevents acetylcholine action without depolarising the end plate. Early fasciculations are absent.
Used for operative relaxation with adequate anaesthesia and ventilatory support. Paralysis includes respiratory muscles. Residual weakness increases aspiration and hypoventilation risks.
Cardiac vagolysis can cause tachycardia, hypertension and increased myocardial oxygen demand. Renal impairment can prolong blockade.
Raising junctional acetylcholine with neostigmine can overcome competitive antagonism after partial recovery. Monitor quantitatively.

reversal
Neostigmine plus an antimuscarinic
Chs. 7, 8, 25
Acetylcholinesterase inhibition → acetylcholine accumulates → competition with residual non-depolarising blocker → restored transmission
Neostigmine increases acetylcholine at both nicotinic and muscarinic synapses. Bradycardia, bronchial secretions, bronchospasm and gastrointestinal activity are unwanted.
Atropine or glycopyrrolate blocks muscarinic effects without blocking the desired Nm action. Atropine alone cannot restore skeletal muscle transmission.
Confirm appropriate spontaneous recovery and a train-of-four ratio of at least 0.9 before extubation. Neostigmine cannot reliably reverse profound block and can prolong phase I succinylcholine block.

myasthenia
Myasthenia gravis
Chs. 7, 25, 65
Autoimmune postsynaptic injury → reduced safety margin for transmission → fatigable weakness
Pyridostigmine inhibits acetylcholinesterase, improving transmission at remaining receptors. Excess causes abdominal cramps, secretions, bradycardia and paradoxical weakness.
Corticosteroids and steroid-sparing agents such as azathioprine reduce immune injury over time. Thymectomy has a role in selected disease.
Bulbar or respiratory deterioration requires emergency respiratory assessment. Plasma exchange or IV immunoglobulin can provide rapid immune benefit. Review medicines that impair transmission.

antihistamines
H1 antihistamines
Ch. 11 · p. 174
Histamine at H1 → Gq signalling → endothelial permeability, itch and bronchial contraction
First generation|Chlorpheniramine, diphenhydramine, promethazine. CNS entry causes sedation and impaired driving. Antimuscarinic effects include dry mouth, retention and blurred vision.
Second generation|Cetirizine, levocetirizine, loratadine, desloratadine and fexofenadine have lower CNS exposure, longer action and fewer antimuscarinic effects. Cetirizine can still cause drowsiness.
H1 inverse agonism reduces sneezing, rhinorrhoea, itch and wheals in allergic rhinitis and urticaria. H2-mediated gastric secretion is a different target.
Some older agents suppress vestibular nausea. Less sedating drugs are preferred for daytime allergy. Avoid combining sedating agents with alcohol.
H1 blockade cannot rapidly reverse airway compromise or shock in anaphylaxis. Adrenaline is essential.

antifungals
Antifungals by target
Ch. 58 · p. 838
Amphotericin B binds ergosterol → membrane pores form → potassium and other cell contents leak → fungal death
Polyenes|Amphotericin B for serious systemic mycoses. Nystatin acts locally against mucosal Candida.
Azoles|Imidazoles include clotrimazole and miconazole. Triazoles include fluconazole, itraconazole and voriconazole. They inhibit fungal CYP51, impairing lanosterol 14α-demethylation and ergosterol synthesis.
Echinocandins|Caspofungin inhibits β-1,3-glucan synthesis in the fungal wall. Important for invasive candidiasis.
Allylamines|Terbinafine inhibits squalene epoxidase and is useful in dermatophyte nail disease.
Other|Flucytosine becomes fluorinated metabolites that disrupt nucleic acid synthesis. Griseofulvin disrupts mitosis in dermatophytes.
Amphotericin causes infusion fever and chills, renal vasoconstriction, tubular injury, hypokalaemia, hypomagnesaemia and anaemia. Monitor kidney function, electrolytes and counts. Liposomal forms reduce nephrotoxicity.
Topical azoles treat superficial infection. Fluconazole covers susceptible Candida and voriconazole is active against Aspergillus. Systemic azoles can cause hepatic injury and important CYP interactions. Check QT and pregnancy risks by agent.

leprosy
Multidrug therapy for leprosy
Ch. 57 · p. 831
Rifampicin binds bacterial RNA polymerase → RNA synthesis stops → susceptible leprosy bacilli die
Combine drugs to suppress resistant subpopulations. Distinguish paucibacillary from multibacillary disease by clinical and bacteriological criteria. Check current national programme guidance.
Rifampicin|Inhibits bacterial RNA polymerase. Bactericidal. Orange secretions, enzyme induction and hepatitis.
Dapsone|Antagonises PABA in folate synthesis. Haemolysis, methaemoglobinaemia and hypersensitivity are important.
Clofazimine|Antimycobacterial and anti-inflammatory effects. Causes reddish-brown pigmentation, dryness and gastrointestinal effects.
Contemporary three-drug programmes commonly use six months for paucibacillary and twelve months for multibacillary disease. Older teaching may omit clofazimine for paucibacillary disease. Monitor nerve function and distinguish reactions from relapse.

scabies
Permethrin and ectoparasites
Ch. 67 · p. 957
Prolonged opening of parasite sodium channels → delayed repolarisation → paralysis and death
Scabies|Typically 5% cream applied thoroughly to indicated skin including folds, finger webs and nail margins, washed off after the recommended interval. Repeat treatment is often needed after a week.
Head lice|Typically 1% lotion or rinse on scalp hair. Use nit combing and check for live lice and local resistance before repeating.
Treat close contacts simultaneously for scabies. Launder recently used bedding and clothing. Post-scabetic itch can persist despite successful eradication.
Transient burning, irritation and redness may occur. Crusted infestation requires specialist combination treatment and infection control.

psoriasis
Topical corticosteroids in psoriasis
Chs. 20 and 66
Glucocorticoid receptor binding → altered gene transcription → fewer inflammatory mediators → reduced erythema, scale and itch
Choose potency by site, thickness and age. Mild hydrocortisone suits sensitive sites for limited courses. Potent preparations such as betamethasone may suit thicker plaques under supervision.
Ointments suit dry plaques and scalp formulations improve access through hair. Emollients and vitamin D analogues such as calcipotriol reduce steroid exposure.
Prolonged or extensive use risks atrophy, striae, telangiectasia, infection and adrenal suppression. Occlusion increases absorption. Avoid unsupervised prolonged potent therapy and abrupt withdrawal after extensive use.
Extensive or resistant disease may require phototherapy, methotrexate, ciclosporin or targeted biological therapy.

acne
Acne vulgaris
Ch. 66 · p. 946
Topical adapalene → more orderly shedding of follicular cells → less plugging → fewer new comedones
Comedones|Topical adapalene normalises follicular keratinisation. Irritation is common.
Inflammatory acne|Benzoyl peroxide is antimicrobial. Combine with appropriate topical treatment and limit antibiotic exposure. Avoid antibiotic monotherapy.
Severe disease|Oral doxycycline may be used for inflammatory disease. Specialist isotretinoin reduces sebaceous activity in severe scarring acne.
Isotretinoin is strongly teratogenic and requires strict pregnancy prevention and monitoring. Avoid concurrent tetracyclines because of intracranial hypertension risk.

vitiligo
Restoring pigmentation
Ch. 66 · p. 946
Narrowband UVB treatment → surviving follicular melanocytes migrate into the epidermis → islands of pigment may appear around hairs
Limited lesions may respond to supervised topical corticosteroids or calcineurin inhibitors such as tacrolimus, particularly on sensitive facial skin.
Narrowband UVB can promote repigmentation in more extensive disease. Psoralen plus UVA is an older option with phototoxic and ocular precautions.
Discuss variable response, slow repigmentation, sun protection and camouflage. Distinguish treatment of inflammatory pigment loss from antifungal treatment of superficial infection.

cholinergic
Cholinergic transmission
Ch. 7 · p. 110
Choline uptake → acetylcholine synthesis and storage → calcium-dependent release → receptor activation → hydrolysis by acetylcholinesterase
Muscarinic|M2 slows the heart through Gi. M3 stimulates secretions, contracts bronchi and detrusor, produces miosis and near accommodation.
Nicotinic|Nn mediates fast autonomic ganglion and adrenal transmission. Nm activates skeletal muscle. Excess stimulation causes fasciculation followed by weakness.
Direct agonists|Bethanechol for selected non-obstructive urinary retention. Pilocarpine for xerostomia and selected ocular indications.
Indirect agonists|Neostigmine for reversal of competitive blockade, pyridostigmine for myasthenia and donepezil for symptomatic Alzheimer treatment.
Adverse effects include salivation, sweating, diarrhoea, cramps, urination, bronchospasm, bradycardia and hypotension. Check bronchial disease and mechanical urinary or bowel obstruction.

poisoning
Organophosphate poisoning
Chs. 7–8 · pp. 110–135
Organophosphate inhibits acetylcholinesterase → acetylcholine accumulates → airway secretions, muscle weakness and CNS depression → risk of respiratory failure
Protect rescuers, remove contaminated clothing and wash exposed skin. Activate emergency services and toxicology support. Suction secretions, oxygenate and support ventilation promptly.
Atropine competitively blocks muscarinic receptors. Titrate under emergency monitoring to improving bronchial secretions, air entry and circulation. Pupil size alone is an unreliable endpoint.
Atropine does not reactivate enzyme or directly reverse Nm paralysis. Early pralidoxime may reactivate phosphorylated enzyme before ageing in appropriate organophosphate poisoning. Seek agent-specific advice.
Treat seizures with benzodiazepines and observe for recurrent toxicity and delayed respiratory weakness. Cholinesterase testing supports diagnosis without delaying treatment.
Carbamates usually cause shorter reversible inhibition. Supportive care and atropine address muscarinic toxicity. Oximes are not routinely required for clear isolated carbamate exposure.

adrenergic
Sympathomimetics and anaphylaxis
Chs. 6, 9 · pp. 92, 136
Adrenaline activates β₂ receptors in airway smooth muscle → cyclic AMP rises → bronchial muscle relaxes → airflow improves
Parallel effects|During anaphylaxis, α₁-mediated vasoconstriction reduces mucosal swelling and supports blood pressure while β₁ stimulation increases cardiac rate and contractility.
Direct|Adrenaline activates α and β receptors. Phenylephrine is mainly α₁, dobutamine mainly β₁ and salbutamol predominantly β₂.
Indirect|Amphetamine increases transmitter release. Cocaine inhibits neuronal reuptake. Ephedrine has mixed direct and releasing actions.
Anaphylaxis|Suspect with sudden airway, breathing or circulatory compromise after exposure, even without rash. Remove trigger if possible, call for emergency help and give IM adrenaline promptly in the anterolateral thigh.
Keep the patient appropriately positioned without sudden standing. Assess airway, oxygenation and circulation. Repeat IM adrenaline per emergency protocol if needed, give IV crystalloid for shock and monitor for recurrence.
Antihistamines may ease skin symptoms after stabilisation. They cannot replace adrenaline. Sympathomimetic adverse effects include tremor, tachyarrhythmia, hypertension and ischaemia. There is no absolute contraindication to IM adrenaline in anaphylaxis.

antagonists
Adrenergic antagonists
Ch. 10 · p. 153
Prazosin blocks vascular α₁ receptors → less vasoconstriction on standing → blood pressure may fall → dizziness or syncope
Nonselective α|Phenoxybenzamine irreversibly blocks α receptors for specialist preoperative pheochromocytoma preparation. Establish adequate α blockade before adding β blockade.
Selective α₁|Prazosin lowers vascular resistance and can cause first-dose syncope. Tamsulosin relaxes prostate and bladder neck smooth muscle in benign enlargement.
Nonselective β|Propranolol reduces rate, contractility and renin release. Uses include angina, selected tachyarrhythmias, tremor, migraine prevention, thyrotoxic symptoms and portal hypertension.
β₁ selective|Metoprolol and atenolol control rate and myocardial oxygen demand. Selectivity is relative. Bisoprolol and specific metoprolol formulations have roles in stable systolic heart failure.
Mixed α₁ and β|Labetalol for selected hypertensive emergencies and hypertension in pregnancy. Carvedilol for stable systolic heart failure.
Avoid propranolol in asthma because β₂ blockade can provoke bronchospasm and oppose rescue bronchodilation. Check severe bradycardia and conduction block. Abrupt withdrawal risks rebound ischaemia.

atenolol
Atenolol
Ch. 10 · p. 153
β₁ antagonism → reduced heart rate, force and renin secretion → reduced myocardial oxygen demand and blood pressure
Used for selected patients with angina, hypertension or tachyarrhythmia. Renal elimination makes kidney function relevant.
Monitor pulse and pressure. Fatigue, cold extremities, bradycardia and masking of hypoglycaemic tachycardia can occur. Cardioselectivity diminishes at higher exposure.

nicotine
Nicotine and tobacco cessation
Chs. 6–8
Nicotinic receptor activation → mesolimbic dopamine release → reinforcement and dependence
Autonomic ganglion and adrenal stimulation increase heart rate and pressure. Repeated exposure causes receptor adaptation. Withdrawal contributes to irritability and craving.
Combustion products add carbon monoxide, carcinogens and irritants, increasing cardiovascular, lung and cancer risks.
Pair behavioural support with appropriate pharmacotherapy. Patches provide steady nicotine and gum can address breakthrough cravings. Varenicline partially activates α4β2 receptors. Bupropion modulates monoamines and is unsuitable in seizure disorders.

ocular
Pupil, pressure and infection
Chs. 7–10, 53, 55
Pilocarpine activates M₃ receptors → ciliary muscle contracts → trabecular outflow increases → intraocular pressure falls
Pilocarpine|M3 stimulation contracts sphincter and ciliary muscle. Miosis and increased trabecular outflow can occur with accommodative spasm.
Tropicamide or atropine|Muscarinic blockade produces mydriasis and cycloplegia. Tropicamide is shorter acting. Screen for angle closure risk.
Phenylephrine|α₁ stimulation contracts radial muscle, dilating the pupil without substantial cycloplegia.
Open-angle glaucoma|Latanoprost increases uveoscleral drainage. Timolol decreases aqueous production but can cause bronchospasm or bradycardia. Acute angle closure is an emergency.
Distinguish allergic, viral and bacterial conjunctivitis. Treat allergy with appropriate topical antihistamines and uncomplicated viral disease supportively. Selected bacterial disease merits topical antimicrobials. Pain or reduced vision requires urgent evaluation.
Trachoma control combines trichiasis surgery, antibiotics such as azithromycin, facial cleanliness and environmental improvement.

ent
Common ENT presentations
Chs. 8, 11, 50, 52
Topical nasal decongestant → mucosal vasoconstriction → temporary relief → risk of rebound congestion with prolonged use
Vertigo|Short-term vestibular suppressants such as cinnarizine may reduce nausea but cause sedation. Positional vertigo often needs repositioning manoeuvres.
Rhinitis|Saline, intranasal corticosteroids and H1 antihistamines target allergic symptoms. Prolonged topical decongestant use causes rebound congestion.
Pharyngitis or tonsillitis|Support viral illness with fluids and analgesia. Confirm likely streptococcal disease according to local criteria before selecting penicillin if appropriate.
Ear infection|Distinguish external from middle-ear disease. Check tympanic membrane integrity before ear drops. Analgesia, observation or systemic antibiotics depend on age, severity and examination.

antimuscarinics
Classification and uses of anticholinergics
Ch. 8 · p. 124
Inhaled ipratropium blocks airway M₃ receptors → less vagal bronchoconstriction → wider airways → lower airflow resistance
Natural tertiary alkaloids|Atropine for symptomatic bradycardia and cholinesterase inhibitor poisoning. Hyoscine for motion sickness.
Semisynthetic|Homatropine for ocular cycloplegia. Ipratropium and tiotropium act predominantly in airways for bronchodilation.
Synthetic tertiary drugs|Tropicamide for fundus examination, trihexyphenidyl for selected parkinsonian tremor and oxybutynin for detrusor overactivity.
Quaternary drugs|Glycopyrrolate reduces secretions and opposes muscarinic effects of neostigmine. Limited brain entry reduces central effects.
These drugs competitively antagonise muscarinic receptors. Nicotinic ganglion and neuromuscular blockers act at separate receptor families.
Check narrow angles, urinary retention, gut obstruction, tachyarrhythmia and cognitive vulnerability. Additive anticholinergic burden increases falls and delirium.

atropine
Atropine by organ system
Chs. 7–8
Atropine blocks cardiac M₂ receptors → less vagal inhibition of the sinoatrial node → heart rate usually rises
Heart|M2 blockade increases sinus rate and AV conduction in appropriate symptomatic bradycardia. Tachycardia can aggravate ischaemia.
Glands and lungs|Reduces salivation and bronchorrhoea in organophosphate poisoning. Can reduce perioperative secretions. Sweat inhibition causes overheating.
Eye|Mydriasis and prolonged cycloplegia assist selected refraction and uveitis management. Photophobia, blurred vision and angle closure risk limit use.
Anaesthesia|Counters neostigmine-induced muscarinic effects during reversal of non-depolarising blockade.
Gut and bladder relaxation can cause constipation and urinary retention. Central toxicity produces agitation, hallucinations and delirium. It does not directly reverse nicotinic muscle weakness.

gram-positive
Gram-positive infection · comparing cell wall inhibitors
Chs. 52, 55 · pp. 766, 801
Vancomycin binds D-Ala-D-Ala → peptidoglycan assembly stalls → wall integrity fails in susceptible growing bacteria
β-lactams|Bind penicillin-binding proteins and prevent peptide cross-linking. Cloxacillin treats susceptible MSSA. Penicillin V covers susceptible streptococci. MRSA expresses an altered target.
Glycopeptides|Vancomycin binds terminal D-Ala-D-Ala on cell wall precursors. IV treatment has a role in serious MRSA infections. Oral delivery acts locally in the bowel.
Check cultures, tissue penetration and true allergy history. Severe immediate β-lactam allergy requires emergency management and careful selection of an alternative.
Rapid IV vancomycin can cause flushing and hypotension. Stop the infusion and assess for anaphylaxis. Slower infusion can reduce rate-related reactions. Monitor renal function and drug exposure to limit nephrotoxicity.

antidepressants
Antidepressant classes and the TCA–SSRI comparison
Chs. 33, 35 · pp. 481–496, 516
Fluoxetine inhibits SERT → less serotonin reuptake → greater synaptic serotonin → slower receptor and circuit adaptation over weeks
SSRIs|Fluoxetine, sertraline and escitalopram preferentially block serotonin reuptake. Uses include major depression, OCD and selected anxiety disorders.
Tricyclics|Imipramine and amitriptyline inhibit noradrenaline and serotonin uptake through NET and SERT. Their additional receptor effects account for much of their toxicity.
SNRIs|Venlafaxine and duloxetine inhibit both transporters with less direct muscarinic blockade than tricyclics. Monitor blood pressure.
MAO inhibitors|Moclobemide reversibly inhibits MAO-A and reduces monoamine breakdown. Check interactions and washout intervals before changing therapy.
Other mechanisms|Bupropion inhibits noradrenaline and dopamine uptake and can provoke insomnia or seizures. Mirtazapine blocks presynaptic α₂ receptors and can increase appetite and sedation.
Imipramine toxicity|Muscarinic blockade causes dry mouth, blurred vision, constipation and retention. H₁ blockade causes sedation and weight gain. α₁ blockade causes postural hypotension.
Cardiac hazard|Tricyclic sodium-channel blockade widens QRS and can trigger ventricular arrhythmias in overdose. Seizures and coma require emergency monitoring. SSRIs generally have a wider overdose safety margin.
Fluoxetine effects|Nausea, diarrhoea, headache, anxiety, insomnia, tremor and sexual dysfunction. Early appetite loss is possible. Watch for hyponatraemia, bleeding, mania and serotonin toxicity.
Fluoxetine and norfluoxetine persist for weeks. CYP2D6 inhibition can increase tricyclic and atomoxetine concentrations. Atomoxetine targets NET and treats ADHD.
Aim for remission, restored function and relapse prevention. Ask about prior mania and suicide risk. Review marked agitation or suicidal thoughts promptly. One week of persistent low mood alone does not establish treatment failure.

bipolar
Bipolar illness and mood stabilisation
Chs. 32–33 · pp. 473–480, 491–492
Reduced need for sleep with increased energy → ask about prior episodes and spending → assess manic switch and immediate risk → review treatment urgently
Recognition|Distinguish decreased need for sleep without tiredness from distressing insomnia. Look for pressured speech, grandiosity, risky behaviour, medication activation, substances and psychosis.
Acute mania|Control agitation and restore safety and sleep. Examples include an antipsychotic such as risperidone and a mood stabiliser such as lithium, selected by severity and comorbidity.
Bipolar depression|Aim for remission without provoking mania. Quetiapine is one option. Avoid antidepressant monotherapy in bipolar I disorder.
Maintenance|Lithium reduces recurrence of mood episodes. Lamotrigine especially helps prevent depressive relapses. Valproate carries major reproductive risks.
Lithium|Influences intracellular signalling including inositol metabolism. Renal clearance and a narrow therapeutic range make levels sensitive to salt and fluid balance.
Monitoring|Document formulation, dose, last dose time and treatment phase. Compare a standardised level about 12 hours after dosing at steady state with the appropriate local target. Check renal function, thyroid, calcium and electrolytes.
Vomiting, dehydration or sodium loss increases renal lithium reabsorption. Thiazides, ACE inhibitors and NSAIDs can raise exposure. Coarse tremor, ataxia, confusion or persistent vomiting warrants urgent toxicity assessment.

antipsychotics
Chlorpromazine and later antipsychotics
Ch. 32 · pp. 462–473, 480
Mesolimbic D₂ antagonism → reduced dopamine signalling → less hallucination and delusional distress
Chlorpromazine|Low-potency first-generation phenothiazine. Used for psychosis and mania, sometimes severe hiccups or vomiting. D₂ blockade at the chemoreceptor trigger zone explains antiemesis.
Other pathways|Nigrostriatal blockade produces dystonia, akathisia and parkinsonism. Tuberoinfundibular blockade raises prolactin, causing galactorrhoea, menstrual changes and sexual dysfunction.
Other receptors|H₁ blockade causes drowsiness and weight gain. α₁ blockade causes postural hypotension. Muscarinic blockade produces dry mouth, constipation, visual blur and urinary retention.
Additional risks|Chlorpromazine can cause photosensitivity, cholestatic jaundice and QT prolongation. Long exposure can cause tardive dyskinesia. Fever, severe rigidity and autonomic instability suggest neuroleptic malignant syndrome.
Haloperidol|High-potency conventional D₂ antagonist. Watch for acute dystonia, akathisia and dose-related rigidity.
Risperidone|Atypical 5-HT₂A and D₂ antagonist used for schizophrenia and mania. Usually less antimuscarinic than chlorpromazine. Prolactin elevation and dose-related movement effects remain important.
Clozapine|Atypical agent for resistant schizophrenia with relatively low extrapyramidal liability. Monitor neutrophils, myocarditis, constipation, seizures and metabolic effects.
Aripiprazole|Partial D₂ agonist with serotonergic actions. Ask specifically about restlessness and impulse-control changes.
Drug-induced rigidity gives objective resistance to passive movement, often with tremor and bradykinesia after a dose change. Negative symptoms include reduced initiative, speech and emotional expression.
Pacing with inner restlessness after haloperidol suggests akathisia. Review dose or switching and consider propranolol if suitable. Record weight, waist, blood pressure, glucose, lipids and baseline movement findings.

anxiety
Anxiolytics by onset and objective
Chs. 29, 33 · pp. 424–437, 492–496
Diazepam enhances GABA action at GABA-A receptors → more frequent chloride channel opening → reduced neuronal excitability → rapid anxiolysis with possible sedation
Immediate relief|Diazepam, lorazepam and alprazolam enhance GABA-A inhibition. Rapid relief can help a selected short crisis. Sedation, amnesia, falls and dependence limit repeated use.
Persistent worry|CBT and an SSRI such as sertraline or escitalopram, or an SNRI such as venlafaxine, support longer-term control. Benefit takes weeks and initial anxiety can increase.
Buspirone|5-HT₁A partial agonist for generalised anxiety. Slow onset and low sedative liability. Unsuitable for immediate panic relief or benzodiazepine withdrawal.
Performance symptoms|Propranolol can reduce tremor and tachycardia. Screen for asthma, bradycardia and heart block. Cognitive worry may persist.
Sedative hazards|Assess sleep apnoea, respiratory insufficiency, myasthenia, liver disease, pregnancy, frailty, substance use and driving duties. Alcohol and opioids increase impairment and respiratory depression.
Alprazolam wears off sooner than diazepam with its long-lived active metabolites. Abrupt withdrawal can occur earlier with shorter action. Diazepam can accumulate and impair next-day coordination.
Clarify whether the goal is control of daytime anxiety or sleep onset. Avoid borrowed hypnotics and assess driving safety. Regular benzodiazepines require a supervised taper.

obesity
Appetite suppression and misuse
Chs. 9, 35 · pp. 146–150, 515–517
Increased hypothalamic noradrenergic activity → reduced hunger → lower energy intake if behaviour also changes
Example|Phentermine is an amphetamine-related sympathomimetic used under restrictions in some countries. Eligibility and permitted treatment duration vary.
Goals|Assess adiposity, complications and contributing drugs. Set realistic health and functional goals alongside nutrition, activity and sleep interventions.
Trade-offs|Initial appetite suppression may wane with tolerance. Weight can return after stopping. Insomnia, anxiety, tachycardia, hypertension and dry mouth limit use.
Selection|Review cardiac history, blood pressure, thyroid disease, pregnancy, substance use and interacting MAO inhibitors. ADHD stimulants should not be repurposed for slimming.
Misuse clues|Escalating intake, taking extra capsules for energy, cravings, early repeat orders and continued use despite palpitations need assessment. Nicotine, caffeine and decongestants can compound sympathetic effects.
Verify ingredients, strength, manufacturer and regulator registration. Compare advertised outcomes with controlled trials, adverse-event rates and follow-up. Chest pain, syncope or severe palpitations require urgent assessment.

general
General anaesthesia and ketamine
Ch. 27 · pp. 399–414
I · Analgesia → II · Excitement → III · Surgical anaesthesia → IV · Medullary paralysis (overdose)
Guedel stages|I extends to loss of consciousness. II features irregular breathing and exaggerated reflexes. III gives progressively deeper relaxation and reflex suppression. IV is dangerous respiratory and circulatory failure. Modern balanced techniques obscure these ether stages.
Inhaled|Nitrous oxide is a gaseous analgesic adjunct. Isoflurane, sevoflurane and halothane are volatile liquids. Inspired concentration and blood solubility affect onset and recovery.
Four IV induction drugs|Propofol, thiopental, etomidate and ketamine. The first three facilitate GABA-A inhibition and provide little analgesia. Propofol can cause hypotension and apnoea, etomidate adrenal suppression.
Balanced technique|Combine hypnosis and amnesia with analgesia, autonomic control and muscle relaxation as needed. Neuromuscular paralysis alone leaves awareness and pain intact.
Ketamine action|Noncompetitive NMDA channel blockade produces dissociation with profound analgesia, amnesia and apparent wakefulness. Eyes can remain open and muscle tone may increase.
Indications|IV or IM use for brief painful procedures, fracture manipulation, burn dressing and selected induction settings. Bronchodilation can help with bronchospasm. Sympathetic stimulation often maintains pressure.
Adverse effects|Vivid dreams, hallucinations, emergence agitation, nausea, salivation, tachycardia and hypertension. Catecholamine depletion can unmask myocardial depression.
Airway|Relative preservation of breathing does not exclude apnoea, aspiration or laryngospasm. Both ketamine and inhaled isoflurane require trained airway support, oxygenation, ventilation, ECG and pressure monitoring.
Volatile agents may depress ventilation and blood pressure and trigger malignant hyperthermia in susceptible people. Stop triggers and institute emergency care including dantrolene.

local
Local anaesthesia and adrenaline
Chs. 9, 26 · pp. 150–151, 386–397
Uncharged base enters axon → intracellular protonation → use-dependent Na⁺ channel block → failure of impulse propagation
Examples|Lignocaine (lidocaine) and bupivacaine are amides. Procaine and tetracaine are esters. Consciousness can be preserved while regional pain transmission stops.
Routes|Topical application, local infiltration, peripheral nerve block and epidural administration depend on formulation. IV lignocaine for arrhythmias has a different purpose. Acidic inflamed tissue reduces penetration.
Adrenaline|Local α₁ vasoconstriction reduces washout, prolongs anaesthesia, lowers peak systemic local anaesthetic exposure and reduces bleeding. It does not eliminate overdose risk.
Limitations|Assess collateral supply and perfusion, particularly in digits or compromised flaps. Avoid vasoconstriction where circulation is impaired. Check concentration, cardiac risk, interactions and site-specific protocol.
Toxicity|Intravascular injection or excessive absorption can cause circumoral numbness, tinnitus, metallic taste, seizures, CNS depression, hypotension and arrhythmias. Bupivacaine has particular cardiotoxicity.
Prevention|Check total exposure, route and product. Use careful incremental administration and monitoring. Suspected systemic toxicity needs immediate resuscitation support and the local lipid rescue protocol.
For labour, low-concentration epidural bupivacaine or ropivacaine, often with an opioid adjunct, permits titration while limiting motor block. Monitor maternal pressure and fetal status.

premedication
Goals of pre-anaesthetic medication
Ch. 27 · pp. 413–414
Assess procedure and patient → select specific goals → anticipate interactions → plan recovery monitoring
Anxiety and recall|Explanation and reassurance first. Midazolam provides anxiolysis and anterograde amnesia when appropriate. It has little analgesic action.
Pain|Use procedure-specific multimodal analgesia. Opioids reduce pain and anaesthetic requirements but increase respiratory depression and emesis.
Secretions and reflexes|Glycopyrrolate or atropine reduces secretions and vagal bradycardia in selected settings. Routine use can cause tachycardia and dryness.
Nausea|Ondansetron or dexamethasone can reduce postoperative nausea in patients at risk. Review prior reactions and the planned operation.
Aspiration|Assess fasting, reflux and gastric emptying. Selected patients may need acid suppression, nonparticulate antacid or a prokinetic. Airway planning remains essential.
Record allergies, usual medicines, previous delayed recovery, frailty and sleep apnoea. Witnessed apnoeas increase concern about sedatives and opioids. Communicate the need for airway precautions and postoperative ventilation monitoring.

hypnotics
Barbiturates, benzodiazepines and Z-drugs
Ch. 29 · pp. 424–437
Enhanced GABA-A chloride conductance → reduced neuronal excitability → sedation and sleep
Barbiturates|Phenobarbital prolongs GABA-A channel opening. High concentrations can gate channels directly and depress excitatory transmission. Progressive respiratory and circulatory depression, enzyme induction and a narrow safety margin limit hypnotic use.
Benzodiazepines|Diazepam and related drugs increase the frequency of channel opening in the presence of GABA. They shorten sleep latency and increase stage N2 while reducing deep slow-wave sleep. Long-lived metabolites impair next-day function.
Z-drugs|Zolpidem, zaleplon and zopiclone are nonbenzodiazepine hypnotics acting at the benzodiazepine site. Zolpidem favours α₁-containing GABA-A receptors and has little useful muscle relaxant or anticonvulsant action.
Zolpidem|Rapid onset and relatively short action suit selected short-term sleep-onset problems. Dizziness, amnesia, falls, complex sleep behaviours and morning impairment can occur, especially with late dosing or other depressants.
Sleep architecture|Barbiturates suppress REM markedly. Benzodiazepines usually suppress it less. Z-drugs generally disturb normal stages less at standard exposure.
Repeated exposure may produce tolerance and dependence in all three groups. Rebound insomnia means sleep is temporarily worse than baseline after withdrawal. REM rebound can produce vivid dreams.
Assess sleep opportunity, stress, caffeine, alcohol, apnoea, pain and work schedule. Prefer CBT for chronic insomnia. Review fall risk, remaining sleep time and driving before considering a hypnotic. Avoid abrupt withdrawal after sustained sedative use.

opioids
Opioid analgesia, substitution and reversal
Ch. 34 · pp. 497–514
μ receptor activates Gi/o → less presynaptic Ca²⁺ entry and more postsynaptic K⁺ efflux → reduced transmitter release and neuronal firing → analgesia
Morphine|Full μ agonist for severe pain. Respiratory depression, sedation, nausea, miosis, constipation, urinary retention, histamine-related hypotension and dependence limit use. Active metabolites accumulate in renal impairment.
Pethidine|Shorter-acting synthetic μ agonist with antimuscarinic effects. Norpethidine accumulation can cause seizures. Serotonergic interactions, especially with MAO inhibitors, limit use.
Pentazocine|κ agonist with weak antagonist or partial agonist activity at μ receptors. Dysphoria, hallucinations and raised cardiac workload can occur. May precipitate withdrawal after full agonists.
Buprenorphine|High-affinity partial μ agonist used for pain and dependence. Can displace a full agonist and reduce net receptor activation, precipitating withdrawal. Respiratory depression remains possible with sedatives.
Dextropropoxyphene|Weak synthetic opioid with little analgesic advantage. Overdose and accumulation of norpropoxyphene can cause seizures and cardiac conduction toxicity. Withdrawn in many countries.
Codeine|A weaker opiate partly converted to morphine by CYP2D6. Poor metabolisers obtain little relief. Ultrarapid metabolism can produce dangerous respiratory depression.
Maintenance therapy|Supervised oral methadone, a long-acting full agonist, or sublingual buprenorphine stabilises receptor occupancy, reducing withdrawal, craving and illicit exposure. Monitor sedation, interactions, diversion and methadone-related QT risk. Include psychosocial support.
Reversal|Slow breathing and reduced consciousness suggest toxicity. Support ventilation and give naloxone, a competitive antagonist, under emergency protocols. Aim for adequate breathing and monitor for acute withdrawal and recurrent depression.
Verify formulation, route and strength. Oral and epidural morphine doses differ substantially. Neuraxial administration requires a suitable preservative-free preparation and monitoring for delayed respiratory depression.

nonopioids
Non-opioid analgesics and antipyretics
Chs. 12, 14 · pp. 193–196, 209–226
Reduced hypothalamic prostaglandin E₂ → lower febrile set point → increased heat loss
Paracetamol|Predominantly central analgesic and antipyretic with little peripheral anti-inflammatory or platelet effect. Less gastric irritation than aspirin. Excess exposure can cause hepatic necrosis.
Aspirin|Irreversibly acetylates cyclooxygenase. Relieves pain and fever, reduces inflammation at higher exposure and suppresses platelet thromboxane. Risks include ulceration, bleeding, bronchospasm and salicylism.
Ibuprofen|Reversibly inhibits cyclooxygenase. Useful for inflammatory pain and fever. Assess renal, gastrointestinal and cardiovascular risks.
Selection|These agents lack typical opioid respiratory depression and dependence. Avoid aspirin in children with viral illness because of Reye syndrome risk.
Acetaminophen and paracetamol are identical. Include cold remedies in the dose history and verify times, strengths, formulation, body weight and co-ingestants.
Overdose saturates normal conjugation routes. Excess reactive NAPQI exhausts glutathione before symptoms become obvious. Obtain urgent assessment, plasma level, transaminases, INR, glucose and kidney function. Unknown timing invalidates the usual single-ingestion nomogram. N-acetylcysteine replenishes glutathione and can help even after delay.

alcohol
Ethanol disposition and treatment goals
Ch. 28 · pp. 415–423
Ethanol → alcohol dehydrogenase forms acetaldehyde → aldehyde dehydrogenase forms acetate
Kinetics|At low concentrations clearance is approximately first order. Alcohol dehydrogenase saturates, so a near-fixed amount is eliminated per hour at intoxicating concentrations. Chronic exposure induces CYP2E1.
Acute exposure|Disinhibition progresses to impaired judgement, incoordination, coma and respiratory depression. Sedatives and opioids magnify risk. Consider aspiration, injury and hypoglycaemia.
Chronic injury|Fatty liver, hepatitis, cirrhosis, pancreatitis, cardiomyopathy, peripheral neuropathy, cognitive injury, malnutrition, tolerance and dependence.
Detoxification|Assess prior seizures, delirium, timing and concurrent drugs. Prevent severe withdrawal with supervised benzodiazepine treatment when indicated. Provide thiamine, nutrition, fluid and electrolyte support. Never delay urgent correction of hypoglycaemia.
Disulfiram|Aldehyde dehydrogenase inhibition raises acetaldehyde after drinking, producing flushing, pounding headache, vomiting, tachycardia and potentially severe hypotension. It deters drinking after detoxification.
Counselling|Use only with informed consent and appropriate liver and cardiovascular assessment. Check cough syrups, mouthwashes, sauces, extracts, aftershaves and tonics. Reactions can persist for up to two weeks after stopping.
Long-term relapse prevention includes psychosocial care and, where appropriate, acamprosate or naltrexone. Review opioid exposure before naltrexone.

dopamine
Why carbidopa accompanies levodopa
Ch. 31 · pp. 452–461
Carbidopa reduces peripheral levodopa conversion → more levodopa reaches the brain → central decarboxylation forms dopamine → motor symptoms may improve
Levodopa|A dopamine precursor carried into the brain by a large neutral amino acid transporter. Dopamine itself crosses poorly. Bradykinesia and rigidity often improve more consistently than tremor or balance.
Carbidopa|Inhibits peripheral aromatic L-amino acid decarboxylase and enters the brain poorly. Less levodopa is wasted outside the CNS, allowing a lower oral dose and preserving central conversion.
Peripheral benefit|Less peripheral dopamine reduces nausea, vomiting and cardiac effects. Orthostatic symptoms can still occur.
Central limitation|Dyskinesia, hallucinations and confusion can persist or increase as more precursor reaches the brain. Treatment improves function without halting degeneration.
Other classes|Pramipexole stimulates dopamine receptors, selegiline inhibits MAO-B, entacapone inhibits peripheral COMT, amantadine modulates NMDA signalling and trihexyphenidyl blocks muscarinic receptors.
Disease progression reduces dopamine storage and buffering. Short levodopa exposure, delayed gastric emptying and competition with dietary amino acids increase dose-to-dose fluctuation.
Document dose times, meals, early-morning stiffness, end-dose slowing and peak involuntary movements. Extended-release tablets are oral products. Confirm release profile, strength and manufacturer instructions before splitting, crushing or converting formulations.

adjuncts
Extending benefit and managing fluctuations
Ch. 31 · pp. 455–461
Peripheral decarboxylase inhibited by carbidopa → COMT remains a route of levodopa loss → entacapone reduces 3-O-methyldopa formation → longer levodopa exposure
COMT blockade|Peripheral entacapone prolongs benefit from levodopa plus carbidopa and reduces end-dose off time. No meaningful antiparkinsonian action alone. Diarrhoea, urine discolouration and increased dyskinesia may occur.
MAO-B blockade|Selegiline and rasagiline decrease brain dopamine breakdown. Consider insomnia, hallucinations and interacting serotonergic agents.
Dopamine agonists|Pramipexole, ropinirole and bromocriptine directly stimulate dopamine receptors. Monitor nausea, postural hypotension, sleep attacks, hallucinations and impulse-control disorders.
Amantadine|NMDA antagonism helps levodopa-induced dyskinesia. Watch for ankle oedema, livedo reticularis and confusion. Renal clearance matters.
Antimuscarinics|Trihexyphenidyl can reduce tremor but may worsen retention, glaucoma and cognition, especially in older adults.
Predictable stiffness before a dose suggests wearing off. Twitching during maximum benefit suggests peak-dose dyskinesia. Review dose size and spacing together. Adding entacapone may require less levodopa to avoid worsening peak effects.

antiepileptics
Match the drug to the seizure
Ch. 30 · pp. 438–451
Identify onset and syndrome → exclude reversible causes → select a suitable single agent → assess seizure control and toxicity before adding therapy
Focal onset|Lamotrigine or levetiracetam are common initial options. Carbamazepine also suppresses focal seizures. Unilateral onset followed by bilateral convulsions still suggests focal onset.
Generalised tonic-clonic|Broad-spectrum choices include levetiracetam, lamotrigine and, under reproductive restrictions, valproate. Review for coexisting absence or myoclonus.
Typical absence|Ethosuximide inhibits thalamic T-type calcium currents. If other seizure types coexist, consider broader coverage.
Myoclonic|Levetiracetam or carefully selected valproate. Carbamazepine and phenytoin can worsen absence and myoclonus.
Carbamazepine|Use-dependent sodium-channel inactivation limits repeated firing. Also useful in trigeminal neuralgia. Dizziness, diplopia, drowsiness and ataxia are common. Check sodium, blood counts, rashes, interactions and autoinduction.
Phenytoin|Similar sodium-channel action for focal and tonic-clonic seizures and a role after benzodiazepines in status. Saturable metabolism makes small dose increases potentially toxic. Acute nystagmus, slurred speech and ataxia contrast with chronic gingival overgrowth, hirsutism and bone loss.
Other targets|Lamotrigine limits sodium-channel firing and glutamate release. Titrate slowly because of rash risk. Levetiracetam binds SV2A and may affect behaviour. Gabapentin binds the α₂δ subunit of calcium channels and is used for focal seizures and neuropathic pain.
Interpret steady-state trough concentrations in context. Typical total concentrations are carbamazepine 4–12 and phenytoin 10–20 micrograms/mL. Low albumin or renal failure can raise the free phenytoin fraction. Check adherence, sleep, alcohol, interactions and seizure classification before escalation.
Protect against injury, time the seizure and place on the side when safe. Never restrain or insert objects into the mouth. Summon emergency help for prolonged or repeated seizures without recovery.

valproate
Valproic acid and sodium valproate
Ch. 30 · pp. 439–449
Valproate favours sodium channel inactivation → fewer repetitive neuronal discharges → reduced seizure propagation
Sodium channels|Favours inactivation of voltage-gated sodium channels, reducing repetitive high-frequency firing and seizure spread.
GABA|Increases inhibitory GABA availability through effects on synthesis and degradation. Several pathways contribute to efficacy.
Calcium channels|Reduction of low-threshold T-type calcium currents helps explain activity against absence seizures.
Uses|Generalised tonic-clonic, myoclonic, absence and selected focal seizures. Other uses include bipolar illness and migraine prevention subject to reproductive safety restrictions.
Adverse effects|GI upset, weight gain, tremor, hair loss and thrombocytopenia. Severe hepatic injury, pancreatitis and hyperammonaemic encephalopathy require urgent recognition. Check liver function and blood counts.
Levels|Typical total epilepsy reference 50–100 micrograms/mL. A result of 200 requires urgent assessment for toxicity, including timing, symptoms, albumin and interactions. Sustained release reduces peak-to-trough swings and can simplify adherence.
Prenatal exposure carries high risks of major malformations and impaired neurodevelopment. Review reproductive plans in all patients, local restrictions, contraception and alternatives with a specialist before conception. Never stop abruptly without supervised replacement planning.

status
Convulsive status epilepticus
Ch. 30 · pp. 449–451
Convulsion lasting ≥5 minutes or repeated seizures without recovery → emergency support and benzodiazepine → longer-acting IV treatment if persistent → intensive care if refractory
First priorities|Activate emergency care, time events, protect airway, support breathing and circulation, obtain glucose and correct hypoglycaemia. Check injury, pregnancy, fever, missed drugs, toxins and electrolytes.
Immediate treatment|IV lorazepam if access is ready. IM midazolam or an appropriate rescue formulation such as buccal midazolam or rectal diazepam avoids delay when access is difficult. Do not attempt oral tablets during a convulsion.
Handover|Record onset, recovery between episodes, prior rescue doses, routes and response. Follow the local repeat-dose limit and monitor respiration, oxygenation, pressure and consciousness.
Persistent seizure|IV levetiracetam, fosphenytoin or valproate according to protocol and contraindications. Assess pregnancy, hepatic disease, cardiac status and seizure syndrome.
Infusion safety|Phenytoin requires compatible fluid, controlled infusion, site observation and ECG and blood-pressure monitoring. Fosphenytoin is water soluble and expressed in phenytoin equivalents. Cardiovascular monitoring remains essential.
Escalation|Phenobarbital may be used under protocol but compounds sedation, hypotension and respiratory depression. Refractory seizures require specialist airway management, anaesthetic therapy and EEG monitoring.
After visible activity stops, persistent unresponsiveness may reflect ongoing electrical seizures, sedation or another acute cause. Arrange investigation and prevention of recurrence.

analeptics
Respiratory stimulation versus receptor reversal
Chs. 34–35 · pp. 510–515
Doxapram stimulates chemoreceptors → increased respiratory drive → brief increase in breathing if respiratory pathways remain functional
Analeptics|CNS stimulants historically used to stimulate breathing in respiratory depression. Doxapram acts mainly through carotid chemoreceptors at lower exposure and more directly on central respiratory centres at higher exposure.
Limitations|A narrow margin separates stimulation from agitation and convulsions. Tachycardia, hypertension and increased oxygen demand are possible. Profound depression, obstruction and muscle paralysis limit efficacy.
Naloxone|Competitive opioid receptor antagonist that reverses opioid-mediated respiratory depression. It will not directly reverse isolated sedative or alcohol effects and may precipitate withdrawal.
Compare breathing rate and depth, oxygenation, carbon dioxide, sedation and duration of response. A higher respiratory rate alone cannot establish adequate gas exchange.
Prioritise airway protection, assisted ventilation and cause-specific treatment. Respiratory stimulants cannot substitute for emergency ventilatory support.
`),F=M(`ospe-methanol
Ch. 28 · Methanol poisoning
Alcohol dehydrogenase converts methanol to formaldehyde, then aldehyde dehydrogenase generates formate. Formate impairs mitochondrial respiration, damaging the optic pathway and causing acidosis.
Fomepizole directly inhibits alcohol dehydrogenase. Ethanol competes as its preferred substrate but complicates glucose and consciousness monitoring. Neither removes accumulated formate.
Establish exposure time, product, quantity, co-ingested alcohol, visual status, breathing and mental state. Assess both patients urgently, even if severity differs.
Follow blood gas, electrolytes, anion and osmolal gaps, renal function and specific alcohol levels. A late normal osmolal gap does not exclude toxicity. Visual symptoms warrant immediate toxicology and dialysis assessment.

ospe-paracetamol
Ch. 14 · Paracetamol toxicity
The nomogram requires a reliable time after a single acute ingestion and a sample drawn at least four hours later. An unknown time makes plotting unsafe.
Obtain paracetamol concentration, transaminases, INR, creatinine and glucose promptly. Repeat as advised. A late low level can coexist with liver damage.
N-acetylcysteine supplies cysteine to restore glutathione, helping detoxify NAPQI. Benefit is greatest early but persists after injury begins.
Seek urgent toxicology guidance and start treatment promptly if toxicity cannot be excluded. IV delivery suits vomiting or impaired consciousness. Oral protocols require a safe airway and reliable retention.

revision-paracetamol-delay
Ch. 14 · Paracetamol toxicity
Excess substrate overwhelms usual conjugation pathways. Oxidative metabolism forms reactive NAPQI faster than glutathione can neutralise it.
Protein binding and mitochondrial injury precede centrilobular necrosis. Early wellbeing can give way to right upper abdominal pain and rising transaminases.
Check timed history, co-ingestants, blood concentration, serial ALT/AST, INR, glucose, acid–base status and creatinine. Confusion or worsening coagulation suggests liver failure.
Do not delay urgent N-acetylcysteine assessment after a potentially toxic exposure. Benefit is highest within eight hours but late injury can still benefit. Use clinical and laboratory endpoints for continuation.

revision-pesticide-exposure
Ch. 7 · Cholinesterase inhibitor poisoning
Avoid secondary contamination. Trained responders use appropriate protective equipment, remove contaminated clothing, isolate it and wash exposed skin thoroughly while securing breathing.
Muscarinic excess produces bronchial secretions, wheeze, miosis and bradycardia. Nicotinic stimulation causes fasciculations followed by weakness. Central effects include seizures and coma.
Prioritise suction, oxygenation and ventilatory support. Atropine antagonises muscarinic effects. Judge response by clearing chest secretions, better ventilation and perfusion, not pupil size alone.
Early oxime therapy may reactivate inhibited enzyme before ageing in susceptible exposures. Follow strength, respiratory mechanics, ECG and recurrence, including delayed respiratory weakness.

revision-phenytoin-dose
Ch. 30 · Phenytoin
Near saturation of hepatic metabolism, elimination becomes capacity limited. A small increase in input can require a disproportionately large rise in concentration to match it.
Acute concentration-related toxicity produces nystagmus, diplopia, dysarthria, ataxia and eventually reduced alertness.
Longer exposure may cause gingival enlargement, hirsutism, neuropathy and bone disease. New ataxia still requires urgent assessment for other neurological causes.
Review formulation, dose timing, adherence, interacting medicines, albumin and hepatic and renal function. Check a properly timed level and consider free phenytoin when binding changes.
Reassess safety and seizure control before supervised small adjustments with repeat levels. Abrupt unsupervised withdrawal risks seizures.

revision-tricyclic-overdose
Ch. 33 · Tricyclic antidepressants
Muscarinic blockade dries secretions and accelerates the pulse. Alpha-1 blockade reduces vascular tone, compounded by myocardial depression.
Fast sodium-channel blockade slows ventricular conduction. Widening QRS, hypotension and ventricular arrhythmia signal severe poisoning.
Watch for sedation, seizures, aspiration, hyperthermia and acidosis, which can worsen cardiotoxicity.
Urgent resuscitation requires continuous ECG, repeat 12-lead tracings, blood pressure, oxygenation, neurological assessment, glucose, blood gases and electrolytes. Sodium bicarbonate is used for significant cardiotoxicity under emergency protocols.

revision-opioid-reversal
Ch. 34 · Opioid poisoning
Assess airway protection, breathing depth and rate, oxygenation, carbon dioxide, consciousness, pulse and pressure. Small pupils support opioid toxicity but may be absent.
Identify formulation, timing and alcohol or sedative co-exposure. Support airway and ventilation immediately.
Naloxone competes at opioid receptors. Dependence increases the risk of abrupt withdrawal, vomiting and agitation. Clinicians titrate to adequate ventilation rather than complete arousal when feasible.
Long-acting opioids can outlast naloxone. Continue monitored observation for recurrent sedation and respiratory depression, with additional antagonist therapy as required.

revision-carbamazepine-ingestion
Ch. 30 · Carbamazepine
Delayed and erratic absorption, especially with modified-release tablets, can cause deterioration after initially mild ataxia.
Escalating drowsiness, agitation, seizures, hypoventilation, hypotension, QRS widening and arrhythmias are danger signs.
Obtain emergency paediatric toxicology assessment. Follow serial consciousness, respiration, circulation, ECG, glucose, electrolytes and drug concentrations until clinically recovering and levels falling.
Consider formulation, timing, likely dose, bowel motility and airway safety. Sedation, vomiting, seizures and ileus increase charcoal complications. Never induce vomiting or give charcoal to a child with an unprotected airway.

tripathi-pneumonia-route
Ch. 1 · exercise 1.1
Chest indrawing and dehydration suggest significant illness. Assess oxygen saturation, danger signs, fluid status and ability to take oral medicines urgently.
For severe illness needing hospital therapy, IV administration provides rapid, predictable systemic exposure. Poor perfusion may make IM absorption unreliable and oral intake may fail.
Collect indicated cultures before antibiotics if immediately feasible. Do not delay effective empirical therapy for results. Review susceptibility and switch to oral treatment once stable and absorbing.

tripathi-iron-absorption
Ch. 2 · exercise 2.1
Acid facilitates iron solubility. Antacids raise gastric pH and some also bind iron in the gut, reducing the fraction absorbed.
Separate iron and antacid by several hours. Review the need for the antacid and adjust iron schedule or formulation for tolerability.
Check elemental iron intake, adherence and subsequent haemoglobin response. Persistent failure prompts evaluation for bleeding, malabsorption or another anaemia.

tripathi-aspirin-glibenclamide
Ch. 2 · exercise 2.2
Glibenclamide stimulates pancreatic insulin release. Sweating and tremor reflect autonomic activation, while confusion suggests neuroglycopenia.
High salicylate exposure can augment glucose lowering. Displacement of protein-bound glibenclamide may transiently increase its active fraction.
Check serial glucose because sulfonylurea hypoglycaemia may recur after apparent recovery. Review renal function and meal intake.
Treat the dental cause. Paracetamol is a reasonable short-term alternative after checking liver risk and avoiding duplicate preparations.

tripathi-contraception-failure
Ch. 3 · exercise 3.1
Rifampicin induces hepatic and intestinal drug-metabolising enzymes, increasing clearance of contraceptive steroids.
Lower hormone exposure may allow ovulation despite correct pill use. Adherence alone cannot overcome induction.
Discuss the interaction before starting treatment and arrange an unaffected method such as an intrauterine device. Induction persists after withdrawal, so follow guidance for backup duration.
Do not interrupt tuberculosis therapy independently. Coordinate pregnancy and tuberculosis care promptly.

tripathi-oral-loading
Ch. 3 · exercise 3.2
Convert the distribution volume first. 1.4 L/kg × 60 kg = 84 L.
The target body amount is 6 mg/L × 84 L = 504 mg. Oral loading dose = 504/0.70 = 720 mg.
Total clearance = 80 mL/h/kg × 60 kg = 4.8 L/h. At target concentration the body eliminates 28.8 mg/h.
Oral maintenance input = 28.8/0.70 = 41.1429 mg/h, equivalent to 987.43 mg/day before rounding. Rounding first to 41 mg/h gives the textbook approximation of 984 mg/day.
The supplied half-life is unnecessary for this calculation. It differs from the simple one-compartment estimate of 0.693 × 84/4.8 ≈ 12.1 h.

tripathi-folate-rescue
Ch. 4 · exercise 4.1
Methotrexate competes at the substrate site of dihydrofolate reductase. Tight binding makes displacement by ordinary substrate concentrations ineffective.
Reduced folate depletion limits thymidylate and purine synthesis. Rapidly renewing oral mucosa and marrow are particularly vulnerable.
Folic acid needs enzymatic reduction through the blocked pathway. Folinic acid (leucovorin) supplies reduced folate and bypasses the block.
Suspected toxicity calls for urgent blood counts, renal assessment, dosing-error review and protocol-directed rescue. Routine folate supplementation serves a different purpose.

tripathi-cirrhosis-monitoring
Ch. 5 · exercise 5.1 · Ch. 42 · exercise 42.1
Rapid sodium and water loss lowers effective circulating volume. Orthostatic hypotension and falling renal perfusion can follow despite residual ascites.
Distal sodium delivery and aldosterone promote potassium and hydrogen loss. Chloride depletion sustains alkalosis. Both hypokalaemia and alkalosis may aggravate hepatic encephalopathy.
Reduced renal delivery of furosemide and compensatory sodium retention can blunt further diuresis. Escalation could worsen kidney injury.
Severe alkalosis, confusion and oliguria require urgent monitored reassessment. Hold diuresis pending assessment, check ECG, electrolytes and creatinine, correct deficits cautiously and investigate other precipitants.
After stabilisation review sodium intake, daily weight, fluid balance and suitability of spironolactone-based therapy.

tripathi-jaundice-suspects
Ch. 6 · exercise 6.1
Symptomatic hepatitis with jaundice requires urgent review and interruption of hepatotoxic agents. Usual stopping thresholds include ALT at least three times normal with symptoms or five times without.
Isoniazid, rifampicin and pyrazinamide can injure the liver. Ethambutol is a less likely culprit. Timing alone cannot distinguish them.
Check bilirubin, enzymes, INR and other exposures. Exclude viral hepatitis and biliary disease. Track biochemical recovery after withdrawal.
Coordinate with the TB programme for a sufficient combination of active, less hepatotoxic agents if treatment cannot pause. Reintroduce selected agents sequentially after recovery with monitoring and adjust duration for omissions.

tripathi-fatigable-weakness
Ch. 7 · exercise 7.1
Fatigable ocular and bulbar weakness suggests impaired neuromuscular transmission. Assess swallowing and respiratory reserve first.
Temporary improvement after a short-acting cholinesterase inhibitor can support the diagnosis, but false results, bradycardia and bronchospasm limit testing. Prefer antibody testing and electrophysiology.
Pyridostigmine prolongs acetylcholine action for symptomatic relief. Persistent generalised disease may need immunotherapy, which acts more slowly.
Image the thymus. Refer for thymoma assessment and consider thymectomy in suitable patients with generalised acetylcholine-receptor-antibody-positive disease even without a tumour.

tripathi-vertigo-retention
Ch. 8 · exercise 8.1
Dimenhydrinate blocks H1 receptors and also has antimuscarinic activity.
Reduced M3 signalling weakens detrusor contraction. Pre-existing prostatic obstruction may convert incomplete emptying into acute retention.
The time course supports a drug trigger. Arrange urgent bladder assessment and decompression, review anticholinergic burden and investigate the underlying obstruction.

tripathi-pupil-dilation
Ch. 9 · exercise 9.1
Halos with elevated pressure raise concern for angle closure. Pain, red eye or sudden visual deterioration requires urgent ophthalmic assessment.
Evaluate anterior chamber depth and angle by gonioscopy before elective dilation. Mid-dilation can precipitate pupillary block in a susceptible eye.
Avoid routine dilation in an occludable angle pending specialist management. Both sympathomimetic and antimuscarinic agents can provoke closure.
If the angle is judged safe, a short-acting agent such as tropicamide limits duration. Phenylephrine contracts the iris dilator without cycloplegia but requires cardiovascular precautions.

tripathi-terazosin-collapse
Ch. 10 · exercise 10.1
Alpha-1 blockade relaxes smooth muscle at the bladder neck and prostate. It reduces dynamic outflow resistance without shrinking the gland.
The same blockade impairs reflex vasoconstriction on standing. Venous pooling reduces preload and cerebral perfusion, especially after the first dose.
Start at the lowest recommended dose, usually at bedtime, and titrate slowly. Review diuretics, vasodilators and volume depletion.
Check standing pressure and advise gradual position changes and fall precautions. Recurrent syncope needs assessment for other causes.

tripathi-glaucoma-wheeze
Ch. 10 · exercise 10.2
Eye drops drain into the nasopharynx, where absorption partly bypasses hepatic first-pass metabolism.
Nonselective timolol blocks bronchial beta-2 receptors, causing bronchospasm and potentially weakening the response to beta-2 agonists. Severe wheeze is an emergency.
Review glaucoma type, target pressure, other medicines and cardiopulmonary disease. For open-angle disease a prostaglandin analogue such as latanoprost avoids beta blockade.
Punctal occlusion reduces systemic exposure but does not make timolol suitable in asthma.

tripathi-driver-rhinitis
Ch. 11 · exercise 11.1
Fexofenadine or loratadine provides peripheral H1 blockade with relatively little CNS penetration. Check individual alertness before driving.
Avoid sedating agents such as chlorpheniramine and promethazine. Even cetirizine causes drowsiness in some drivers.
For predictable seasonal symptoms, regular intranasal corticosteroid therapy begun before exposure controls inflammation and congestion. Nasal cromoglicate is another preventive option requiring frequent use.
Review pollen avoidance, spray technique, eye symptoms and possible asthma.

tripathi-recurrent-headache
Ch. 12 · exercise 12.1
Document attack frequency, disability, aura pattern, vomiting and analgesic days. Look for sudden onset, new deficits or changing pattern requiring investigation.
Review cardiovascular disease, blood pressure, pregnancy and interactions before a triptan. Use early in the headache phase of established migraine.
Vomiting favours a nasal or subcutaneous route where appropriate. An antiemetic can improve tolerance of oral rescue.
Frequent disabling attacks, poor response or medication overuse warrant prevention. Select an agent such as propranolol or amitriptyline according to comorbidity and track headache days.

tripathi-knee-pain-aspirin
Ch. 14 · exercise 14.1
Previous infarction and stenting confer high baseline cardiovascular risk. Preserve prescribed antiplatelet therapy and prioritise exercise, physiotherapy and local pain control.
Systemic NSAIDs may raise blood pressure, promote fluid retention and increase thrombotic and gastrointestinal risk. Diclofenac and COX-2 selective agents raise particular vascular concerns.
Ibuprofen can compete with aspirin for platelet COX-1 and blunt irreversible inhibition. Even naproxen increases bleeding risk with aspirin.
Topical NSAIDs give useful knee analgesia with lower systemic exposure. Check skin integrity and avoid duplicating oral products.

tripathi-hand-stiffness
Ch. 15 · exercise 15.1
Switching NSAIDs may improve pain or tolerance but will not prevent erosions. Persistent synovitis warrants early rheumatology-directed disease modification.
Consider weekly methotrexate with folate supplementation where suitable. Review pregnancy plans, liver disease, infection risk, lung history, blood count, renal and liver tests.
Explain that improvement takes several weeks. Monitor laboratory safety and joint disease activity, adjusting to target over successive visits.
Reassess pantoprazole when the NSAID is reduced. Prior ulcer, age, anticoagulation and continued NSAID exposure influence ongoing gastroprotection.

tripathi-frequent-inhaler
Ch. 16 · exercise 16.1
Salbutamol activates bronchial beta-2 receptors. Increased cyclic AMP relaxes smooth muscle rapidly but leaves the inflammatory process largely untreated.
Daily symptoms and nocturnal waking indicate poor control. Assess current severity, exacerbations, lung function, adherence, technique and triggers.
Use inhaled corticosteroid-containing treatment. In appropriate adults, low-dose ICS–formoterol can serve as both maintenance and reliever therapy according to the treatment step.
Where this is unavailable, use regular controller therapy and a compatible reliever. Provide a written action plan and review response promptly.

tripathi-theophylline-interaction
Ch. 16 · exercise 16.2
Theophylline has a narrow therapeutic index. Erythromycin can reduce hepatic clearance and sustained fever can further slow elimination.
Accumulation explains vomiting, CNS stimulation and tachycardia. Severe toxicity may progress to arrhythmias or seizures.
Urgently review dosing and hold suspected therapy pending assessment. Check a timed level, serial ECG, electrolytes and clinical status.
Review antibiotic indication, choose a less interacting option when suitable and arrange concentration monitoring whenever clearance changes, including after stopping the interacting medicine.

tripathi-delayed-response
Ch. 18 · exercise 18.1
Carbimazole is converted to methimazole, which blocks thyroid peroxidase-dependent iodination and coupling. Stored hormone continues to enter circulation for weeks.
A suitable beta blocker can reduce tremor and tachycardia while synthesis inhibition takes effect. Screen for bronchospasm and conduction problems.
High TSH with low free T4 suggests excessive suppression. TSH stimulation can enlarge the gland despite hypothyroidism.
Review adherence and dose, assess structural enlargement and adjust antithyroid therapy against serial thyroid tests. Fever or sore throat warrants urgent assessment for agranulocytosis.

tripathi-steroid-surgery
Ch. 20 · exercise 20.1
Prolonged supraphysiological steroid exposure suppresses the hypothalamic–pituitary–adrenal axis. A taper does not establish normal cortisol reserve.
Trauma and major surgery raise cortisol requirements. Inadequate replacement risks refractory hypotension, hypoglycaemia and adrenal crisis.
Inform anaesthesia of dose and duration. Maintain necessary baseline coverage and provide perioperative stress glucocorticoids when suppression is possible, using parenteral therapy while oral intake is unreliable.
Monitor circulation, glucose, infection and wound healing. Reduce supplemental treatment as stress resolves and resume a supervised taper guided by the underlying disease and adrenal recovery.

tripathi-prostate-pain
Ch. 21 · exercise 21.1
Continuous triptorelin initially stimulates pituitary GnRH receptors, briefly increasing LH and testosterone. This tumour flare can precede receptor downregulation and androgen suppression.
Early worsening alone does not prove resistance. Urgently exclude retention, pathological fracture or spinal compression, particularly with back pain or neurological signs.
An androgen receptor antagonist around initiation can blunt flare. A GnRH antagonist avoids the initial surge.
Match analgesia to pain severity and organ function. Consider palliative radiotherapy for a painful focal lesion and oncology-directed skeletal protection when indicated.

tripathi-tamoxifen-monitoring
Ch. 22 · exercise 22.1
Tamoxifen antagonises oestrogen signalling in breast tissue but has partial agonist activity in the endometrium. Polyps, hyperplasia and carcinoma are relevant possibilities.
Ultrasound thickening alone is nonspecific in asymptomatic users. Review bleeding, discharge, risk factors and imaging findings with gynaecology. Any postmenopausal bleeding needs prompt investigation.
Balance recurrence reduction against thromboembolic and uterine risk, tolerance, treatment duration and pathology.
In a confirmed postmenopausal patient, an aromatase inhibitor may be an alternative. Assess fracture risk and bone density when comparing options.

tripathi-contraceptive-screening
Ch. 22 · exercise 22.2
Establish pregnancy likelihood, recent intercourse, lactation, return of menses and contraceptive preferences. At nine months, breastfeeding alone is unreliable contraception.
Ask about migraine aura, smoking and age, thromboembolism, hypertension, vascular disease, breast cancer, liver disease and interacting enzyme inducers.
Measure blood pressure before combined hormonal contraception. A progestogen-only pill may suit lactation or oestrogen-related vascular concerns after checking its own eligibility criteria.
Routine pelvic examination, cervical screening, coagulation and metabolic panels are unnecessary solely to start pills. Use pregnancy testing and targeted investigations as clinically indicated.

tripathi-burn-intubation
Ch. 25 · exercise 25.1
Major burns induce extrajunctional nicotinic receptors. Widespread depolarisation by suxamethonium can then cause massive potassium release and cardiac arrest.
Risk rises after roughly the first day or two and can persist for months. A normal baseline potassium does not exclude it.
With uncertain timing favour a nondepolarising rapid-onset agent such as rocuronium under anaesthetic supervision.
Burns may increase nondepolariser requirements. Use quantitative monitoring, planned reversal and ventilatory support until recovery.

tripathi-labour-analgesia
Ch. 26 · exercise 26.1
A lumbar epidural permits incremental analgesia and maintenance through a catheter. Combined spinal–epidural analgesia can provide faster onset.
Low-concentration bupivacaine or ropivacaine blocks sensory conduction while limiting motor weakness. An opioid adjunct can reduce local anaesthetic requirements.
Consider duration, motor block, systemic toxicity and maternal cardiovascular status. Ropivacaine generally has a wider cardiac safety margin than bupivacaine.
Check consent, coagulation and infection risks. Monitor maternal pressure, block height and fetal wellbeing.

tripathi-breakthrough-seizures
Ch. 28 · exercise 28.1
Sleep deprivation lowers seizure threshold. Heavy drinking may disrupt dosing and sleep, and falling alcohol levels can increase neuronal excitability.
Review the seizure description, injury, adherence, vomiting, timing of doses, interacting substances and possible metabolic triggers. Check sodium and a timed carbamazepine level when useful.
A provoked breakthrough does not automatically require a higher maintenance dose. Reassess once reversible factors are addressed.
Discuss regular sleep, avoiding binge drinking, medication adherence, seizure first aid and local driving and water-safety restrictions.

tripathi-late-night-hypnotic
Ch. 29 · exercise 29.1
Clarify sleep pattern, available sleep time, naps, caffeine, anxiety, pain, nocturia and possible sleep apnoea. Assess falls, cognition and other sedatives.
Prioritise behavioural insomnia treatment and a regular wake time. A late dose leaves little time for elimination before morning activities.
Long half-life, active metabolites and reduced hepatic clearance increase residual effects. Older adults also have increased pharmacodynamic sensitivity.
Even short-acting hypnotics can impair balance and memory. Avoid routine benzodiazepines and Z-drugs in this setting, especially with limited sleep time or alcohol exposure.

tripathi-new-seizures
Ch. 30 · exercise 30.1
Time the seizure, clear hazards, cushion the head and turn onto the side when safe. Never restrain or insert objects into the mouth. Call emergency services for prolonged or repeated seizures, injury or breathing problems.
Right-arm onset suggests a focal seizure spreading bilaterally. Exclude acute metabolic precipitants and assess structural injury promptly.
Two unprovoked seizures over 24 hours apart usually justify treatment while arranging EEG and imaging. Discuss recurrence risk and safety.
Choose focal-seizure monotherapy such as lamotrigine or levetiracetam according to titration needs, mood, interactions and reproductive considerations. Optimise one agent before substitution or combination.

tripathi-levodopa-fluctuations
Ch. 31 · exercise 31.1
Early-morning and pre-meal stiffness suggests low levodopa exposure at the end of a dose interval. Facial movements around peak effect suggest peak-dose dyskinesia.
Document dose times, meals, mobility and abnormal movements. Review delayed absorption and competition with dietary amino acids.
Smaller, more frequent doses can smooth peaks and troughs. A modified night schedule may address morning immobility.
A COMT or MAO-B inhibitor can prolong benefit but may worsen dyskinesia unless levodopa is reduced. Consider amantadine for troublesome dyskinesia and avoid abrupt withdrawal.

tripathi-pacing-haloperidol
Ch. 32 · exercise 32.1
An inner urge to move with repetitive pacing soon after haloperidol escalation suggests akathisia from dopamine D2 blockade.
Ask specifically about restlessness, relief with movement, hallucinations, distress and suicidality. Screen for rigidity, fever or autonomic disturbance requiring emergency assessment.
Increasing the dose for presumed relapse may worsen akathisia. Review reduction or switching to an agent with lower extrapyramidal liability.
Propranolol can help if blood pressure, pulse and airway history permit. A short supervised benzodiazepine course carries sedation and dependence risks.

tripathi-sertraline-first-week
Ch. 33 · exercise 33.1
Serotonin reuptake inhibition begins early, but mood improvement usually takes several weeks. Nausea, headache and activation may precede benefit.
Assess suicidal thoughts, severe agitation, akathisia, manic symptoms and serotonergic combinations. Fever, clonus or confusion requires urgent assessment.
If tolerable and safe, provide support and close follow-up. Slower titration may reduce adverse effects.
Review adherence, diagnosis, dose and adequate trial duration before switching. Avoid unnecessary combination therapy and plan drug-specific tapering or washout when changing agents.

tripathi-crush-analgesia
Ch. 34 · exercise 34.1
Reduced consciousness and a weak rapid pulse suggest shock or associated head injury. Prioritise airway, oxygenation, haemorrhage control, immobilisation and resuscitation.
Reduced responsiveness does not establish pain relief. Assess pain alongside neurological and circulatory changes.
IM and subcutaneous uptake is unpredictable during hypoperfusion. Oral therapy risks aspiration. Monitored IV titration permits prompt adjustment.
Morphine may worsen hypotension and respiratory depression. A trauma clinician may consider carefully titrated fentanyl or ketamine according to physiology, with airway capability and continuous monitoring.

tripathi-donepezil-tolerance
Ch. 35 · exercise 35.1
Donepezil reversibly inhibits acetylcholinesterase. Increased muscarinic activity increases gut motility and secretion. Nicotinic effects can contribute to cramps.
Check fluid loss, weight, pulse, syncope and concomitant rate-slowing medicines. Severe symptoms require prompt review before further dosing.
One week is too early to judge cognitive benefit. Record baseline function and caregiver observations and reassess over weeks to months.
Delay escalation if poorly tolerated. Consider a different cholinesterase inhibitor such as transdermal rivastigmine or, in appropriate dementia stages, memantine.

tripathi-captopril-collapse
Ch. 36 · exercise 36.1
Furosemide rapidly reduces circulating volume, increasing dependence on angiotensin II to maintain pressure. Captopril removes that compensatory vasoconstriction.
First-dose hypotension may be profound. Assess airway, perfusion, ECG, oxygenation, renal function and electrolytes urgently and exclude arrhythmia, bleeding or cardiogenic shock.
Position safely and withhold further pressure-lowering doses pending evaluation. Give cautious monitored fluid replacement only if depleted, considering pulmonary congestion.
Assess volume status before initiation, avoid excessive diuresis and start low with supervised pressure and renal checks.

tripathi-beta-blocker-timing
Ch. 38 · exercise 38.1
Beta blockade initially reduces heart rate and contractility. Starting during shock or unstable decompensation can worsen output.
Over time, reducing sympathetic toxicity, arrhythmia risk and adverse remodelling improves survival in stable heart failure with reduced ejection fraction.
Begin an evidence-based agent such as carvedilol, bisoprolol or extended-release metoprolol succinate once adequately decongested and haemodynamically stable.
Use a low starting dose and gradual titration. Monitor pulse, pressure, conduction, weight and worsening congestion alongside other guideline-directed therapies.

tripathi-angina-bronchodilator
Ch. 40 · exercise 40.1
Nonselective beta blockade may constrict airways and oppose inhaled salbutamol. Ipratropium does not eliminate this risk.
If beta blockade is indicated, a low-dose beta-1 selective agent such as bisoprolol may suit stable COPD. Selectivity decreases at higher exposure. Monitor wheeze and exercise capacity.
A calcium-channel blocker such as amlodipine can prevent angina without bronchial beta blockade. Sublingual nitrate provides rapid symptom relief.
Address long-term event risk separately through lipid lowering, appropriate antiplatelet therapy, smoking cessation and blood pressure control.

tripathi-iron-route
Ch. 44 · exercise 44.1
Verify iron deficiency, daily elemental iron content rather than mixture volume, adherence and interfering food or medicines.
Ferric iron needs solubilisation and reduction for efficient uptake. Rabeprazole suppresses gastric acid and can impair absorption of non-haem iron.
Review the indication for acid suppression and consider a suitable ferrous salt with a tolerable schedule. Check haemoglobin response and replenish stores.
Investigate malabsorption and occult loss if response remains inadequate. IV iron is appropriate when oral therapy fails, is intolerable or rapid replacement is necessary.

tripathi-bleeding-antibiotic
Ch. 45 · exercise 45.1
Broad-spectrum antibiotics may reduce intestinal vitamin K production. Illness, altered intake and interacting medicines can amplify warfarin activity.
Check baseline and early repeat INR during antibiotic therapy and after cessation. Counsel about bruising, haematuria and gastrointestinal bleeding.
Active bleeding with falling haemoglobin needs urgent assessment of circulation, bleeding site, blood count and coagulation. Withhold warfarin and review the antibiotic.
Major bleeding generally requires urgent four-factor prothrombin complex concentrate plus IV vitamin K alongside resuscitation. Lesser bleeding is managed according to INR, severity and thrombotic risk.

tripathi-ulcer-antibiotic
Ch. 47 · exercise 47.1
Recurrent duodenal ulcer raises suspicion of H. pylori. Review NSAIDs, adherence and alarm features, and provide appropriate acid suppression for healing.
Seek referral for stool antigen, breath testing or endoscopic assessment when feasible. Recent antibiotics and proton pump inhibitors can produce false-negative results.
If testing is genuinely unavailable, weigh empiric eradication against resistance and unnecessary exposure under regional guidance. Document prior nitroimidazole and fluoroquinolone exposure.
Use a complete locally supported combination, avoiding empiric reuse of resistance-prone drugs. Arrange proof of eradication at least four weeks after antibiotics and two weeks off a PPI when feasible.

tripathi-antiemetic-reaction
Ch. 48 · exercise 48.1
Torticollis, jaw spasm and sustained upward gaze soon after an antiemetic suggest acute dystonia with an oculogyric crisis.
Metoclopramide or prochlorperazine can block nigrostriatal D2 receptors, producing relative cholinergic excess. Children are particularly susceptible.
Stop the suspected medicine, verify the administered dose and assess airway urgently because laryngeal involvement can threaten ventilation.
Emergency clinicians use an age-appropriate parenteral anticholinergic or antihistamine such as diphenhydramine. Observe for recurrence and document the reaction.

tripathi-febrile-diarrhoea
Ch. 49 · exercise 49.1
Check pulse, pressure, mucosa, urine output and ability to drink. Replace ongoing losses with oral rehydration solution and continue feeding. IV fluid is indicated if severe dehydration develops or drinking fails.
Fever, tenesmus or blood suggests inflammatory disease. Assess sepsis, immune status and exposure history. Obtain stool studies, including Shiga toxin testing when indicated.
Many cases resolve without antibiotics. Severe presumptive shigellosis or systemic illness may justify empiric treatment guided by local susceptibility, followed by targeted therapy. Avoid antibiotics in suspected Shiga toxin-producing E. coli infection.
Avoid loperamide and other motility suppressants with fever or inflammatory diarrhoea because of retention and colonic complications. Reassess worsening pain or systemic signs.

tripathi-surgical-prophylaxis
Ch. 50 · exercise 50.1
Distinguish low-risk elective laparoscopy, often requiring no prophylaxis, from open or higher-risk biliary operations. Assess diabetes, immune suppression, jaundice, recent inflammation and likely spillage or conversion.
If indicated, target expected skin and biliary organisms using the local surgical protocol. Check severe allergy history and prior resistant isolates.
A typical prophylactic example in a 60 kg adult is cefazolin 2 g IV within 60 minutes before incision. Confirm local agent choice, weight thresholds and contraindications.
Redose for prolonged surgery according to drug half-life or major blood loss. Stop at closure in uncomplicated prophylaxis. Established infection requires a separate treatment plan.

tripathi-sinusitis-antidepressant
Ch. 51 · exercise 51.1
Purulence alone does not distinguish viral from bacterial disease. Establish whether symptoms persist without improvement for at least ten days, begin severely with sustained high fever and facial pain, or worsen after initial recovery.
Assess orbital or neurological signs urgently. Uncomplicated early illness often warrants supportive care and safety-net review.
Moxifloxacin and amitriptyline can both prolong QT, increasing the risk of torsades, especially with electrolyte depletion.
If bacterial treatment is justified, consider amoxicillin with or without clavulanate according to local guidance, allergy and prior exposure. Other QT-prolonging drugs also require scrutiny.

tripathi-suspected-enteric-fever
Ch. 52 · exercise 52.1
Assess hydration, mental state, abdominal guarding, bleeding and sepsis. Obtain cultures before treatment when feasible. Deterioration warrants prompt empirical therapy rather than waiting for results.
Clarify prior tablets and regional resistance. Oral azithromycin may suit uncomplicated susceptible infection. Severe disease generally needs admission and parenteral treatment, such as ceftriaxone where likely active.
The exercise illustrates 75 mg/kg × 25 kg = 1,875 mg ceftriaxone per day. Check the current paediatric protocol for dose ceiling and full course, often 10–14 days with ceftriaxone, adjusted for complications.
One active drug generally suffices. Suspected extensive resistance or complications warrant specialist input. Review susceptibility and response before broadening or narrowing coverage.

tripathi-cervicitis-partner
Ch. 53 · exercise 53.1
Pelvic tenderness and dyspareunia raise concern for ascending pelvic inflammatory disease. Check pregnancy, systemic illness, guarding and abscess risk. Exclude ectopic pregnancy urgently when relevant.
Obtain gonococcal and chlamydial tests where possible without delaying indicated empiric treatment. Offer HIV and syphilis testing.
For likely PID in a suitable nonpregnant outpatient, a common approach combines ceftriaxone, doxycycline and metronidazole to cover gonococci, chlamydia and anaerobes. Pregnancy, severe illness or unreliable follow-up favours referral.
Arrange evaluation and presumptive treatment of recent partners for both infections. Avoid sexual contact until treatment is completed, symptoms settle and partners are treated. Reassess within 72 hours.

tripathi-renal-antibiotic-dosing
Ch. 54 · exercise 54.1
Confirm clinical and radiological evidence of ventilator-associated pneumonia. Obtain respiratory and blood cultures and review prior antibiotics, resistant isolates and the ICU antibiogram.
Cefotaxime does not reliably cover Pseudomonas. Gentamicin has limited pulmonary penetration and renal toxicity. Check whether a better active antipseudomonal backbone is available before accepting this pair.
Verify weight, stability of creatinine clearance and urine output. Use a renal dosing reference separately for each drug. Loading exposure depends mainly on distribution, while maintenance depends on clearance.
At 50 mL/min gentamicin may accumulate. Apply the institutional weight-based regimen and correctly timed concentrations to determine subsequent doses or intervals. Monitor creatinine, hearing and concomitant nephrotoxins.
Review cultures early and discontinue unnecessary combination therapy.

tripathi-recurrent-cystitis
Ch. 55 · exercise 55.1
Fever makes simple cystitis uncertain. Check flank pain, vomiting, haemodynamics, pregnancy status, renal function and prior cultures. Suspected pyelonephritis during pregnancy warrants urgent hospital assessment.
Choose pregnancy-compatible therapy with adequate tissue penetration guided by local resistance, such as a suitable cephalosporin. Adjust to urine susceptibility. Nitrofurantoin and oral fosfomycin are unsuitable for renal infection.
Support hydration and consider paracetamol after checking contraindications. Symptom relief alone cannot treat systemic infection.
Document culture-confirmed recurrences, triggers and structural risks before prevention. Persistent recurrence may justify susceptibility-guided continuous or post-coital prophylaxis with pregnancy-specific review.

tripathi-interrupted-therapy
Ch. 56 · exercise 56.1
Previous interruption raises concern for relapse with acquired resistance. Reinfection is also possible. Smear positivity establishes neither species nor susceptibility.
Institute airborne precautions, notify the TB programme and urgently transfer specimens for rapid molecular testing, culture and susceptibility testing, including rifampicin and isoniazid.
Review the previous regimen, treatment interruptions, adverse effects, contacts and HIV status. Arrange prompt specialist-guided treatment after sampling, particularly if clinically unwell.
Use current programme regimens selected by resistance profile. Avoid simply restarting leftovers, adding a single drug or automatically using obsolete retreatment schedules.
Arrange adherence support, toxicity checks, sputum follow-up and contact evaluation.

tripathi-leprosy-recurrence
Ch. 57 · exercise 57.1
Distinguish relapse or reinfection from inflammatory reactions, including erythema nodosum leprosum. Persistent smear positivity may include nonviable bacilli.
Review original classification, treatment duration, adherence, interval since cure, lesion evolution and serial bacterial indices. Seek specialist histology and resistance testing when possible.
Document sensory and motor deficits. New nerve-function impairment requires urgent assessment and treatment to prevent disability.
Confirmed susceptible multibacillary recurrence generally requires programme-directed multidrug therapy with rifampicin, clofazimine and dapsone. Resistance requires a specialist alternative. Reactions need separate anti-inflammatory care.

tripathi-candida-diabetes
Ch. 58 · exercise 58.1
Oesophageal involvement requires systemic therapy. Oral fluconazole is well absorbed and commonly used for 14–21 days if swallowing is possible and susceptibility is likely.
If oral treatment is impractical, consider IV fluconazole or an echinocandin, then switch when able. Reassess persistent symptoms for resistant Candida or other diagnoses.
Fluconazole inhibits CYP2C9 and can raise glibenclamide exposure. Reduced food intake further increases the risk of prolonged hypoglycaemia.
Monitor glucose closely and arrange supervised adjustment of diabetes therapy. Review renal and liver function, other interactions and underlying immune risks.

tripathi-occupational-exposure
Ch. 60 · exercise 60.1
A puncture with blood from an untreated HIV-positive source is a significant exposure. Wash with soap and water, report immediately and document depth, device, visible blood and timing.
Urgently initiate eligible prophylaxis as soon as possible, ideally within hours and generally no later than 72 hours. Do not wait for baseline test results.
Verify current national HIV programme or WHO PEP guidance and institutional occupational-exposure protocol. A common three-drug course uses tenofovir, lamivudine or emtricitabine, and dolutegravir for 28 days.
Check renal function, pregnancy, interactions, dosing by age and weight, source resistance and baseline HIV, hepatitis B and C status. Arrange follow-up testing, hepatitis B protection and adherence support.

tripathi-vivax-recurrence
Ch. 61 · exercise 61.1
Early recurrent parasitaemia suggests inadequate blood-stage clearance from vomiting, poor absorption, incorrect dosing, substandard medicine or chloroquine resistance. Relapse, reinfection and missed mixed infection remain possible.
Repeat species identification and quantify parasitaemia. Evaluate severity and verify weight-based intake, product and local resistance patterns.
Treat suspected chloroquine-resistant uncomplicated vivax with an effective locally recommended artemisinin combination. Severe malaria needs urgent parenteral treatment.
Primaquine targets hypnozoites and cannot replace effective blood-stage therapy. Review the completed radical-cure course, quantitative G6PD result, haemoglobin, haemolysis, pregnancy and breastfeeding before continuing or repeating it.

tripathi-liver-abscess-route
Ch. 62 · exercise 62.1
Metronidazole acts against invasive trophozoites. Vomiting initially compromises oral dosing, making IV delivery reasonable.
High oral bioavailability supports switching once intake is reliable. Count both routes toward the planned tissue-active course.
Radiological healing may lag for months. A shrinking cavity with clinical recovery alone does not require repeated metronidazole.
Follow tissue therapy with a luminal amoebicide such as paromomycin to eliminate intestinal carriage even if stool examination is negative.
Persistent fever, enlargement or rupture risk warrants reassessment of diagnosis, bacterial infection and drainage indications.

tripathi-neurocysticercosis
Ch. 63 · exercise 63.1
Confirm viable parenchymal disease and exclude ocular involvement, hydrocephalus, diffuse oedema and extraparenchymal cysts. Assess intracranial pressure before provoking inflammation.
Control seizures promptly with an appropriate antiseizure agent. Address raised intracranial pressure first and defer antiparasitic drugs while unsafe.
For more than two viable parenchymal cysts without contraindications, specialist protocols generally combine albendazole and praziquantel for 10–14 days.
Begin corticosteroid coverage before antiparasitic therapy to limit inflammatory oedema. Review interactions, blood counts and liver safety. Repeat imaging and individualise seizure-treatment duration.

practice-rash
Chs. 6 and 51 · Antimicrobial hypersensitivity
Establish latency from first and last doses, rash morphology, distribution, itching, recurrence, prior tolerance and response to withdrawal. Review photographs or hospital records.
Urticaria, swelling, breathing difficulty or hypotension suggests immediate hypersensitivity. Blisters, painful mucosa, fever, facial oedema or organ injury raise concern for severe delayed reactions.
Record co-trimoxazole as trimethoprim plus sulfamethoxazole, including route, date, treatment and all concurrent drugs or infections. Either component may be responsible.
Avoid an indiscriminate label covering every antibiotic. Seek specialist evaluation before future exposure and avoid rechallenge after severe cutaneous reactions.

practice-slimming
Chs. 9 and 35 · Adrenergic and central stimulation
Identify the actual product, ingredients, dose escalation and timing. Include nicotine replacement, smoking, caffeine, decongestants and possible undeclared stimulants.
Sympathomimetic appetite suppressants can increase catecholamine signalling. Nicotine stimulates autonomic ganglia and adrenal release, adding to tachycardia, hypertension and insomnia.
Check pulse, pressure, temperature, mental state and ECG. Chest pain, syncope, severe hypertension, arrhythmia or agitation requires emergency assessment.
Assess tolerance, craving, impaired control, withdrawal, continued use despite harm and disordered eating. Avoid further unverified stimulant exposure and arrange support.

practice-garden
Chs. 7 and 8 · Cholinergic toxicity
The combination suggests cholinesterase inhibition. Muscarinic stimulation causes lacrimation, bronchial secretion and bronchospasm. Nicotinic overstimulation leads from fasciculation to neuromuscular failure.
Atropine blocks muscarinic receptors and improves secretions and ventilation. It neither reactivates the enzyme nor directly restores skeletal muscle transmission.
Progressive weakness despite a clearer chest is dangerous. Reassess respiratory strength, gas exchange and airway protection continuously and provide ventilatory support as needed.
Identify the active chemical and exposure route safely. Consult toxicology regarding oximes for suspected organophosphates, delayed weakness and alternative diagnoses.

practice-sleep-shifts
Chs. 29 and 33 · Hypnotics and anxiety
Establish sleep opportunity, shift timing, caffeine, apnoea symptoms, persistent excessive worry, mood symptoms and effects on safe driving.
Circadian disruption calls for protected sleep, appropriate timing of light and behavioural strategies. Chronic anxiety may respond to psychotherapy or an SSRI over several weeks.
A benzodiazepine can rapidly sedate and reduce anxiety but impairs reaction time, especially with long half-life, active metabolites or alcohol.
Repeated use can lead to tolerance, dependence and rebound symptoms. Avoid borrowed medication and driving when sleepy or impaired. Review occupational safety before prescribing.

practice-family-screen
Chs. 6 and 61 · G6PD deficiency and antimalarials
Ask about the original itinerary, drug or brand, timing, pallor, dark urine, fever, transfusion and concurrent infection. Seek the prescription and previous laboratory results.
Familial episodes suggest inherited G6PD deficiency. Oxidant agents such as primaquine can precipitate haemolysis. Exclude hepatic injury and malaria itself.
Quantitative G6PD activity may appear normal during acute haemolysis as older deficient cells disappear, or after transfusion. Repeat after recovery when needed.
Choose prophylaxis by destination, species, resistance, pregnancy and comorbidities. Do not use primaquine or tafenoquine without appropriate quantitative eligibility testing.

practice-dental-culture
Chs. 50 and 52 · Antibacterial selection
Reassess drainage, facial spread, trismus, airway symptoms and systemic illness. Fever supports adjunctive antibiotics, while deep-space infection requires urgent referral.
Identify the implicated penicillin, timing, symptoms, treatment and subsequent tolerance. Distinguish gastrointestinal intolerance from anaphylaxis or severe delayed skin injury.
Cover oral streptococci and anaerobes as clinically indicated. Metronidazole alone leaves aerobic streptococcal gaps. Select alternatives according to allergy risk and local guidance.
Review culture quality, susceptibility and response to source control. Narrow therapy and reassess persistent fever rather than automatically broadening coverage.

practice-antacid
Ch. 53 · Tetracycline absorption
Doxycycline binds polyvalent cations such as iron, calcium, magnesium and aluminium, forming poorly absorbed complexes.
Verify supplement and antacid ingredients, interval between products, dose, formulation, vomiting, diarrhoea and storage. Separate mineral products according to the specific product instructions.
Take with adequate water and remain upright to reduce oesophageal injury. Determine whether the prescribed duration and expected response interval have elapsed.
Reassess diagnosis, adherence, susceptibility and complications before concluding resistance or changing antibiotics. Persistent fever after travel needs prompt evaluation.

practice-formulary
Chs. 5 and 19 · Essential medicines and insulin
Compare licensed source, quality assurance, human insulin versus analogue, concentration, device, onset, peak and duration. Match basal or meal coverage to actual patient needs.
Assess meal regularity, monitoring capacity, dexterity, hypoglycaemia risk and ability to understand switching instructions. One product may not cover every regimen.
Verify unopened cold-chain requirements and product-specific in-use temperature and expiry limits. Avoid freezing or excessive heat and plan safe storage during transport and power interruptions.
Compare independent evidence for glucose control, severe hypoglycaemia and adherence. Include needles, testing, training, wastage and supply continuity in total cost rather than relying on promotional claims.

practice-transplant
Chs. 58, 65 and 71 · Ciclosporin interactions
Several azoles inhibit CYP3A-mediated ciclosporin metabolism and some affect intestinal transport. The magnitude varies by azole, formulation and dose.
Increased exposure can constrict renal arterioles, reducing filtration and raising creatinine. Hypertension and hyperkalaemia may coexist.
Verify baseline and correctly timed repeat ciclosporin concentrations, renal trend, urine output, pressure, electrolytes and other nephrotoxins. Consider dehydration, rejection, obstruction and infection.
Contact the transplant team urgently for monitored adjustment or an alternative antifungal. Repeat monitoring after azole discontinuation because ciclosporin levels may fall.

practice-gout
Chs. 14 and 15 · Gout and anti-inflammatory therapy
Podagra suggests a gout flare. Exclude septic arthritis urgently when indicated, even if crystals are present. Consider trauma, cellulitis and calcium pyrophosphate disease.
Review renal function, ulcer history, anticoagulants, interacting drugs and the exact old prescription. Serum urate may be normal during an attack.
NSAIDs risk recurrent bleeding and kidney injury. Reduced renal clearance and strong CYP3A or P-glycoprotein inhibitors increase colchicine toxicity.
A short corticosteroid course or intra-articular treatment may be suitable once infection is excluded. Consider glycaemic effects. Long-term urate control is separate from acute symptom relief.

practice-recovery
Ch. 25 · Residual neuromuscular blockade
Pancuronium competitively blocks muscle nicotinic receptors without producing unconsciousness. Wakefulness and hand grip do not establish adequate recovery.
Support airway and ventilation immediately. Assess carbon dioxide, oxygenation, temperature, opioids, renal function and quantitative train-of-four response at the adductor pollicis.
After adequate spontaneous recovery, neostigmine increases acetylcholine to compete with the blocker. Pair with an antimuscarinic such as glycopyrrolate to limit bradycardia and secretions.
Deep blockade may require continued ventilation. Confirm a quantitative train-of-four ratio of at least 0.9 and adequate clinical airway function before extubation.

practice-facial-cream
Chs. 20 and 66 · Topical treatment and corticosteroid toxicity
Identify every ingredient, steroid potency, quantity, application frequency and duration. Ask about eyelids, occlusion, other cosmetics and sharing of prescription medicines.
Thin facial skin increases absorption. Potent corticosteroids can cause acneiform eruptions, atrophy, telangiectasia, perioral dermatitis and pigment change.
Confirm vitiligo against fungal infection, post-inflammatory change and drug-related hypopigmentation. Review lesion borders, scale, distribution and progression.
Arrange supervised withdrawal or adjustment of inappropriate products. For confirmed facial vitiligo consider specialist-guided topical calcineurin inhibition, sun protection and follow-up.

practice-exercise
Ch. 10 · Beta-adrenoceptor blockade
Atenolol reduces beta-1-mediated sinus acceleration, atrioventricular conduction and contractility. Resting pulse falls and peak exercise cardiac output may be limited.
Assess timing, resting and standing pressure, heart rate, hydration, renal function and ECG. Distinguish drug effect from conditioning and conduction disease.
Syncope, chest pain, severe breathlessness, hypotension or marked symptomatic bradycardia requires urgent evaluation.
Review verapamil, diltiazem, digoxin and other rate-slowing agents, including beta-blocker eye drops. Reassess indication and dose without abrupt unsupervised cessation.

practice-activation
Chs. 32 and 33 · Mania and antidepressant activation
Decreased need for sleep, increased activity and risky spending suggest mania or hypomania. A previous spontaneous episode increases suspicion of bipolar illness rather than isolated antidepressant activation.
Clarify duration, impairment, psychosis, mood elevation or irritability, family history and collateral observations. Review antidepressant changes, steroids, stimulants, substances and thyroid disease.
Assess suicide risk, agitation, exploitation, finances, driving and capacity. Severe impairment or immediate danger calls for emergency psychiatric care.
Obtain prompt specialist review of antidepressant continuation and appropriate antimanic treatment. Avoid escalating antidepressant monotherapy.

practice-procedure
Chs. 27 and 29 · Premedication and sedation
Snoring and witnessed pauses suggest obstructive sleep apnoea. Clarify prior drug, dose, delayed recovery, airway intervention, daytime somnolence, CPAP use and sedative co-exposures.
Sedatives reduce upper-airway tone and arousal. Opioids further depress ventilatory drive. Routine sedation may carry more risk than benefit.
Use explanation and reassurance for anxiety. If medication is essential, anaesthesia staff should individualise and titrate it with monitoring and airway support available.
Communicate suspected apnoea and prior oversedation at handover. Plan opioid-sparing analgesia, appropriate CPAP, monitored oxygenation and ventilation, and observation before discharge.

practice-convulsions
Ch. 30 · Convulsive status epilepticus
Repeated seizures without recovery constitute an emergency. Ask onset, last normal consciousness, duration, drug names, doses, routes, times and effects, including prehospital rescue medication.
Protect the airway, support ventilation and circulation, check glucose immediately and assess reversible causes while treatment proceeds.
A rapidly acting benzodiazepine is first line. IV lorazepam suits established access. IM midazolam or an approved buccal or intranasal rescue route avoids waiting for a vein.
Count prior doses to avoid excessive sedation. Monitor breathing, oxygenation, ECG and pressure continuously with assisted ventilation ready.
Persistent convulsions require prompt escalation to a protocol-directed longer-acting agent such as levetiracetam and intensive care for refractory seizures.
`),I=new Map(`sources|4|How can insulin be a biological drug without extraction from an animal pancreas?|Recombinant production uses cells carrying the relevant genetic instructions to make human insulin. The source is a production system, while the therapeutic product is still a protein.
routes|7|Why might swallowing a sublingual dose change its effect?|Drug absorbed through oral mucosa enters systemic veins rapidly. Swallowed drug must reach the gut and traverse portal circulation. The same nominal dose can therefore give a different onset and systemic exposure.
disposition|24|Can a single IV anaesthetic dose wear off before the liver eliminates it?|A lipid-soluble agent first reaches the highly perfused brain. Redistribution to muscle and fat lowers the brain concentration below the effective threshold. Repeated dosing changes this pattern as peripheral stores fill.
monitoring|39–40|Why can a level measured after the first dose mislead you?|With repeated dosing, residual drug accumulates until average input and elimination match. Compare samples at the same point in the dosing interval and interpret them in light of the half-life.
metabolism|28|Does conjugation guarantee that activity ends?|Morphine-6-glucuronide retains analgesic activity. A polar metabolite may still act at a receptor, so reduced elimination of that metabolite can matter even when parent concentrations fall.
interactions|988|Why can iron reduce an oral antibiotic’s effect without changing liver enzymes?|Iron can bind a tetracycline in the gut and form a poorly absorbed complex. This is an absorption interaction. Review coadministered supplements and timing before assuming bacterial resistance.
receptors|49|How can a partial agonist both activate and antagonise the same receptor?|Alone it produces a response with lower intrinsic efficacy. With a full agonist present it occupies sites that would otherwise generate a larger response, so the net effect may fall.
response|68|How would you recognise reversible competition on a log dose–response graph?|Look for a roughly parallel rightward shift with a preserved maximum. More agonist is needed for the same response. A depressed maximum requires another explanation, such as insurmountable antagonism.
reactions|99–100|Why does the timing of exposure matter when assessing fetal risk?|The developing organs change in susceptibility over time. Interference during organ formation can alter structure. Later exposure may impair growth or function. Record the exposure window alongside the medicine and dose.
toxicity|94–95|How do you distinguish toxicity from allergy in a history?|Ask whether symptoms amplify a known pharmacological effect and whether exposure increased. Excessive exposure supports toxicity. An immune reaction can occur after a small exposure in a sensitised person.
genetics|76|How can slow acetylation link isoniazid and hydralazine toxicity?|Reduced NAT2 activity slows handling of selected substrates. Isoniazid neuropathy and hydralazine-associated lupus are examples of different outcomes linked to this inherited metabolic phenotype.
dependence|98–99|Is withdrawal alone proof of compulsive drug use?|Physiological adaptation can develop during prescribed therapy. Withdrawal reflects this adaptation. To assess compulsive use, separately ask about impaired control and continued consumption despite harm.
essential|72, 81|Why should an essential list scrutinise a fixed-dose combination?|A combination can simplify administration when every ingredient is indicated. A fixed ratio can also prevent individual titration and expose the patient to unnecessary ingredients. Compare its advantage with prescribing components separately.
selection|81–82|Why might a prescriber reject a familiar drug for a particular patient?|A medicine with established efficacy can be unsuitable because of comorbidity. For example, nonselective beta blockade can worsen asthma. Check the treatment objective against patient risks before confirming the choice.
prescribing|81–82|What makes a prescription irrational even when its spelling and units are correct?|A medicine may have no indication, duplicate another treatment or conflict with a comorbidity. Match each prescribed item to a diagnosis or prevention goal and define how benefit will be evaluated.
counselling|82|What should the patient be able to explain before leaving?|Ask them to describe when and how they will use the medicine, what improvement to expect and when to return. Misunderstanding may otherwise be mistaken for pharmacological failure.
antimicrobials|741|Why classify an antibiotic by both target and effect on survival?|The target names the disrupted process. The killing or growth-inhibiting effect describes the organism’s response. Tetracyclines and aminoglycosides both act on 30S ribosomes but generally differ in their effect on viability.
stewardship|744|What distinguishes superinfection from persistence of the original infection?|A different organism gains an ecological advantage after susceptible flora are suppressed. New thrush during antibacterial treatment fits this pattern. Persistence of the original organism instead calls for reassessing susceptibility, exposure and source control.
sulfonamides|758|Why combine sulfamethoxazole with trimethoprim?|Sequential inhibition makes it harder for bacteria to maintain reduced folate production. Similar elimination half-lives help sustain overlapping exposures. The tablet ratio need not equal the ratio at the site of action.
gram-positive|806–807|Why can vancomycin remain active against an organism resistant to methicillin?|Altered penicillin-binding proteins interfere with beta-lactam action. Vancomycin recognises the peptide terminus of a wall precursor instead. Replacement of that terminus can separately reduce vancomycin binding.
gram-negative|772–774|Why is the word penicillin insufficient when discussing Pseudomonas?|Activity depends on the particular side chain, penetration and susceptibility to bacterial enzymes. Piperacillin has antipseudomonal potential. Ordinary penicillin G cannot be substituted on the basis of shared class.
penicillins|769|Why does probenecid prolong penicillin G exposure?|Probenecid inhibits proximal tubular secretion of organic anions. Renal elimination of penicillin G slows and plasma concentrations persist longer. The bacterial target and intrinsic antibacterial potency do not change.
cephalosporins|776–778|Why name an individual cephalosporin after giving its generation?|Generation predicts broad trends. Ceftazidime and ceftriaxone are both third generation, yet ceftazidime has activity against susceptible Pseudomonas that ceftriaxone lacks. A clinical answer should specify the coverage needed.
tetracyclines|786|Why ask about antacids when a tetracycline seems ineffective?|Multivalent cations can bind the antibiotic before absorption. Less free drug crosses the gut wall. Check the exact preparation because the size of the food and mineral effect differs among tetracyclines.
anaerobes|894–895|Why does metronidazole work selectively in a low-oxygen environment?|Susceptible organisms reduce the nitro group to reactive intermediates that damage DNA. Ordinary aerobic pathogens do not activate it efficiently. Mixed infections may therefore leave part of the flora untreated.
antivirals|850|Where does aciclovir acquire its selectivity?|Herpesvirus thymidine kinase performs the first phosphorylation efficiently in infected cells. Host enzymes complete activation. The triphosphate preferentially interferes with viral DNA synthesis, explaining poor activity against latent infection.
malaria|873–874, 883–886|Why does rapid clearance of circulating parasites not guarantee radical cure?|Blood-stage activity can relieve the acute illness while dormant hepatic forms of vivax or ovale remain. Distinguish clearance of blood infection, prevention of recrudescence and prevention of relapse when naming a drug.
parasites|910|Why can treatment of filariasis briefly worsen symptoms?|Rapid loss of microfilariae can provoke inflammatory reactions to dying parasites. Distinguish this host response from direct drug toxicity and assess the species and parasite burden when estimating risk.
cancer|921|Why is folinic acid used for rescue after high-dose methotrexate?|Folinic acid already supplies a reduced folate form. It bypasses the inhibited reduction step and restores substrate for nucleotide synthesis. Ordinary folic acid still depends on reduction and is not equivalent rescue.
immunosuppression|939|What do ciclosporin and tacrolimus share despite binding different proteins?|Ciclosporin binds cyclophilin and tacrolimus binds FKBP. Both drug–protein complexes inhibit calcineurin, reducing T-cell cytokine transcription. The binding partners differ while the downstream pathway converges.
nsaids|211–214|Why can platelet inhibition outlast aspirin in plasma?|Aspirin irreversibly modifies platelet cyclooxygenase. Platelets cannot readily replace that enzyme, so recovery depends largely on new platelets. This separates the time course of platelet action from plasma elimination.
gout|231|Why does colchicine relieve a flare without correcting hyperuricaemia?|Binding tubulin disrupts microtubule-dependent neutrophil migration. This interrupts the inflammatory response to crystals. The existing urate burden and its long-term management remain separate issues.
dmards|228|Why might an early pain score underestimate the value of methotrexate?|Disease modification develops over weeks. A rapid analgesic response and slower control of synovitis are different outcomes. Follow joint swelling, function and toxicity as well as early pain relief.
blockade|375|What does fade during repeated nerve stimulation suggest?|A progressively smaller twitch during a train of stimuli suggests impaired maintenance of transmission. Competitive blockers affect prejunctional facilitation as well as postsynaptic receptors. Phase I depolarising block classically lacks this fade.
succinylcholine|378|Why is succinylcholine especially dangerous after major burns?|Increased availability of extrajunctional receptors can greatly amplify potassium efflux during depolarisation. A sudden extracellular potassium rise can cause lethal arrhythmias even though the usual paralysis is brief.
pancuronium|379|Why can weakness persist longer than expected in kidney disease?|Renal excretion contributes substantially to pancuronium clearance. Accumulation can prolong competitive block. Confirm recovery by objective monitoring instead of relying on elapsed time.
reversal|375, 119|Why can neostigmine help one block but prolong another?|Increasing acetylcholine helps overcome competition at Nm receptors. During a phase I depolarising block, additional agonist action sustains depolarisation. Identify the type and depth of block before considering reversal.
myasthenia|119|Why is pyridostigmine useful for repeated daytime symptom control?|Its longer action allows less frequent administration than short-acting alternatives. Increased junctional acetylcholine improves the chance of reaching threshold, but the autoimmune loss of functional receptors still needs separate attention.
antihistamines|180|Why can two H1 blockers cause very different levels of drowsiness?|Brain entry and affinity for central receptors determine much of the sedative effect. Peripheral relief of allergic symptoms can persist despite limited brain penetration. Individual impairment still matters when driving.
antifungals|839|Why change amphotericin B formulation if the fungal target is unchanged?|Lipid delivery alters distribution and exposure of host tissues. A liposomal preparation can improve tolerability and reduce renal injury. The fungal membrane target remains ergosterol and renal monitoring remains necessary.
leprosy|833|How can a visible drug effect undermine leprosy treatment?|Clofazimine can discolour skin and other tissues during prolonged exposure. Explain this possibility before treatment, ask about distress and distinguish expected pigmentation from new inflammatory lesions.
scabies|962–963|Why can treating only the most visibly affected person fail?|Close contacts may harbour mites before developing obvious symptoms. Untreated contacts can reintroduce infestation even after effective skin treatment. Ask about household exposure and how completely the preparation was applied.
psoriasis|950|Why should steroid potency depend on the body site?|Thin or occluded skin permits greater exposure. Prolonged treatment can cause atrophy, purpura and impaired healing. A regimen used on a thick plaque may be inappropriate for the face or flexures.
acne|953–954|Why is pregnancy prevention central to systemic isotretinoin use?|Retinoid exposure during pregnancy can disturb development. The safety plan begins before therapy and extends after stopping. A short plasma half-life alone is insufficient justification for relaxing prevention requirements.
vitiligo|950–951|What does ultraviolet exposure add to psoralen treatment?|Psoralens photosensitise the skin. Controlled UVA exposure activates the photochemical effect used to stimulate repigmentation. Uncontrolled exposure can cause burns, so skin and eye precautions are central.
cholinergic|110|How would blocking vesicle loading differ from blocking acetylcholinesterase?|Failure to store acetylcholine reduces transmitter available for subsequent release. Inhibiting acetylcholinesterase instead prolongs the effect of released transmitter. Both intervene in the same synapse at different steps.
poisoning|123|Why might a patient need ventilation despite drying of secretions?|Atropine improves muscarinic airway effects while respiratory muscle weakness can persist at nicotinic junctions. Assess ventilation and strength independently. Enzyme reactivation has a separate, time-dependent role.
adrenergic|143|What is Dale’s vasomotor reversal?|After sufficient alpha blockade, adrenaline’s vasoconstrictor component is suppressed and beta-2 vasodilation can dominate. A pressor response becomes a depressor response, illustrating different receptors on vascular muscle.
antagonists|155|Why does blocking alpha receptors cause dizziness on standing?|Gravity shifts blood toward the legs. Reflex vasoconstriction normally preserves venous return. Alpha blockade limits this compensation, so standing pressure can fall despite an acceptable seated reading.
atenolol|158, 163|Does beta-1 selectivity guarantee airway safety?|Selectivity describes a preference at a given exposure. At higher concentrations beta-2 blockade becomes more likely. Ask about airway disease and assess pulse and renal function when evaluating risk.
nicotine|134|How can a partial agonist reduce both craving and reward?|Varenicline provides some receptor stimulation during abstinence. Occupied receptors also limit the extra response to inhaled nicotine. These two effects follow from affinity combined with lower intrinsic activity.
ocular|167–169|How do two eye drops lower the same pressure by different routes?|Timolol reduces aqueous production while latanoprost promotes outflow. Separate inflow from drainage in a diagram. The mechanisms also explain why drug selection depends on systemic risks such as bronchospasm.
ent|183|Why might an older antihistamine work better for motion sickness than a newer one?|Vestibular suppression depends on central actions. Older agents reach the brain more readily and often have antimuscarinic activity. The same properties increase drowsiness and impair driving.
antimuscarinics|124–126|Why can glycopyrrolate reduce secretions with fewer central effects?|Its permanently charged quaternary structure limits passage through lipid barriers such as the blood–brain barrier. Peripheral muscarinic blockade persists, so dry mouth and urinary retention can still occur.
atropine|126|Why can an antimuscarinic block sweating despite sympathetic innervation?|Most eccrine sweat glands receive sympathetic fibres that release acetylcholine onto muscarinic receptors. Blocking those receptors impairs evaporative cooling and increases heat risk.
antidepressants|486–489|Why does a tricyclic often produce more autonomic adverse effects than fluoxetine?|Both can inhibit serotonin uptake. Tricyclics additionally antagonise muscarinic, histamine and alpha receptors. Link these actions to dry mouth, sedation and postural hypotension when comparing tolerability.
bipolar|477|How might a new thiazide prescription increase lithium toxicity?|Sodium loss promotes proximal tubular reabsorption of sodium and lithium. Lithium clearance falls even if the prescribed dose stays unchanged. Review new medicines and fluid balance when interpreting a rising level.
antipsychotics|465|Why do dopamine antagonists affect both vomiting and prolactin?|Dopamine receptors serve different functions at different sites. Blockade in the chemoreceptor trigger zone reduces emetic signalling. Blockade at pituitary lactotropes removes tonic inhibition of prolactin release.
anxiety|495|Why distinguish buspirone from a rapidly acting sedative?|Buspirone has a delayed anxiolytic benefit and usually less sedation than benzodiazepines. The absence of immediate sleepiness is not evidence of failure. It is unsuitable as an instant rescue for panic.
obesity|516|Why is stimulant-induced appetite loss insufficient evidence for long-term weight treatment?|Short-term appetite suppression must be weighed against cardiovascular stimulation, sleep disturbance and misuse potential. A durable improvement in health requires evidence beyond transient reduction in food intake.
general|402|Why can high blood solubility slow inhalational induction?|More anaesthetic dissolves in blood before its partial pressure rises. This slows the rise of alveolar and brain partial pressures. Distinguish the speed of equilibration from the concentration needed for anaesthesia.
local|389|Why can infiltration fail around an infected tooth?|Acidic tissue shifts a weak base toward the charged form. Less neutral drug crosses the nerve membrane, so less reaches the intracellular channel site. This explains why inflammation can reduce blockade.
premedication|413|Why choose premedication by objective rather than a fixed combination?|Relief of anxiety, amnesia, analgesia and aspiration precautions are distinct goals. Select only the actions required for that patient and procedure. Excess sedation can compromise respiratory safety.
hypnotics|433|Why is zolpidem called a nonbenzodiazepine despite acting at a benzodiazepine site?|Its chemical structure differs while its receptor action overlaps. It favours hypnotic effects through GABA-A modulation. The structural distinction does not eliminate next-day impairment or dependence risk.
opioids|509–512|Why can a mixed opioid precipitate withdrawal in someone taking a full agonist?|A drug with lower efficacy or antagonism at mu receptors can displace the full agonist. The abrupt reduction in receptor signalling can cause withdrawal despite the new drug having analgesic properties of its own.
nonopioids|224|Why can early symptoms underestimate paracetamol injury?|Glutathione initially buffers a reactive metabolite. Once protective capacity is exhausted, cellular damage can evolve before obvious clinical signs. Suspected overdose requires urgent assessment regardless of apparent wellbeing.
alcohol|421|Why does disulfiram cause an unpleasant reaction after alcohol?|Ethanol still becomes acetaldehyde, but aldehyde dehydrogenase inhibition slows the next step. Acetaldehyde accumulates and produces flushing, nausea and cardiovascular symptoms. This deterrent mechanism does not treat acute withdrawal.
dopamine|455–456|Why does adding carbidopa reduce peripheral adverse effects but leave dyskinesia possible?|Less levodopa becomes dopamine outside the brain and more reaches the CNS. Peripheral nausea can decrease while central dopaminergic effects persist or increase, including involuntary movements.
adjuncts|459|Why can entacapone improve wearing-off yet increase dyskinesia?|Inhibition of peripheral COMT prolongs levodopa exposure. Motor benefit lasts longer but excess dopaminergic stimulation may also become more apparent. Relate symptoms to the dose cycle.
antiepileptics|443|Why is ethosuximide a poor answer for a patient with multiple seizure types?|Its principal clinical role is absence seizures, linked to thalamic T-type calcium currents. It cannot be assumed to protect against accompanying generalised tonic–clonic seizures. Establish the full seizure history.
valproate|441|Why might total phenytoin mislead after valproate is added?|Valproate can displace phenytoin from protein and inhibit its metabolism. Free and total concentrations may move differently. Interpret clinical signs alongside the free concentration where available.
status|449–450|Why plan beyond the first benzodiazepine in convulsive status?|Immediate seizure interruption and sustained prevention of recurrence are different tasks. Support airway and circulation, check reversible causes and arrange protocol-directed escalation if seizures continue.
analeptics|515|Why is a respiratory stimulant a poor substitute for ventilation?|The margin between stimulation and convulsions can be narrow. A drug cannot remove an airway obstruction or restore a paralysed muscle by increasing central drive. Adequate gas exchange is the outcome to assess.`.split(`
`).map(e=>{let[t,n,r,u]=e.split(`|`);return[t,{page:n,prompt:r,reason:u}]}));function L({topic:e}){let n=P.get(e);return n?h.jsxs(h.Fragment,{children:[h.jsx(`div`,{className:`lesson-jumps`,role:`group`,"aria-label":`Jump to section`,children:[[r,`Drugs`,`.profiles`],[m,`Flowchart`,`.pathway`],[f,`In depth`,`.reasoning`],[t,`Recall`,`.recall-check`]].map(([e,t,n])=>h.jsxs(`button`,{onClick:e=>{let t=e.currentTarget.closest(`.lesson`)?.querySelector(n);t&&(t.tabIndex=-1,t.focus({preventScroll:!0}),t.scrollIntoView({behavior:matchMedia(`(prefers-reduced-motion: reduce)`).matches?`instant`:`smooth`}))},children:[h.jsx(e,{}),t]},n))}),h.jsx(R,{lines:n,topic:e,lesson:!0}),h.jsx(c,{topic:e}),h.jsx(`small`,{children:`For exam revision. Check clinical decisions against current local guidance.`})]}):null}function R({lines:n,topic:r,lesson:i}){let o=r&&I.get(r),[c,l,...d]=n,p=d.filter(e=>e.includes(`|`)),m=r&&N.get(r),g=d.filter(e=>!/[|→]/.test(e));return h.jsxs(`section`,{className:`study-note`,children:[m&&h.jsxs(`div`,{className:`must-know`,children:[h.jsxs(`h4`,{children:[h.jsx(a,{}),` Must know`]}),h.jsx(`ol`,{children:m.slice(0,3).map(e=>h.jsx(`li`,{children:e},e))})]}),h.jsx(`h4`,{children:c}),r&&h.jsxs(`div`,{className:`lesson-figure`,children:[r===`antimicrobials`&&h.jsx(j,{}),h.jsx(b,{topic:r}),h.jsx(w,{topic:r}),h.jsx(O,{topic:r})]}),d.filter(e=>e.includes(`→`)).map(e=>h.jsx(s,{practice:!0,line:e},e)),p.length>0&&h.jsx(`table`,{children:h.jsx(`tbody`,{children:p.map(e=>{let[t,n]=e.split(`|`);return h.jsxs(`tr`,{children:[h.jsx(`th`,{scope:`row`,children:t}),h.jsx(`td`,{children:n})]},t)})})}),g.length>0&&h.jsx(`ul`,{children:g.map(e=>h.jsx(`li`,{children:e},e))}),m&&h.jsxs(`div`,{className:`reasoning`,children:[h.jsxs(`h4`,{children:[h.jsx(f,{}),` In depth`]}),h.jsx(`dl`,{children:m.slice(3).map(e=>{let[t,n]=e.split(`|`);return h.jsxs(`div`,{children:[h.jsx(`dt`,{children:t}),h.jsx(`dd`,{children:n})]},t)})})]}),i&&r&&h.jsx(e,{topic:r}),o&&h.jsxs(`details`,{className:`recall-check`,children:[h.jsxs(`summary`,{children:[h.jsx(t,{size:19}),o.prompt]}),h.jsx(`div`,{children:o.reason}),h.jsxs(`small`,{children:[`Tripathi, 8th ed. · `,/[–,]/.test(o.page)?`pp.`:`p.`,` `,o.page]})]}),h.jsxs(`small`,{className:`reading-reference`,children:[h.jsx(u,{}),` Further reading · K. D. Tripathi · Essentials of Medical Pharmacology, 8th ed. · `,l]})]})}function z({q:e}){let t=F.get(e.id),n=[...new Set(e.topics)],r={Q291:[`cancer`],Q145:[`dmards`],Q242:[`dmards`],C05:[`dmards`],Q395:[`pancuronium`,`reversal`],C03:[`blockade`,`pancuronium`,`reversal`],Q208:[`reactions`,`prescribing`],Q143:[`local`],Q017:[`antagonists`,`atenolol`]};return h.jsxs(h.Fragment,{children:[t&&h.jsx(R,{lines:[`Case reasoning`,t[0],...t.slice(1)]}),(r[e.id]??n).map(e=>P.has(e)&&(t?h.jsxs(`details`,{children:[h.jsxs(`summary`,{children:[`Review · `,P.get(e)[0]]}),h.jsx(R,{topic:e,lines:P.get(e)})]},e):h.jsx(R,{topic:e,lines:P.get(e)},e)))]})}export{L as Lesson,z as default};