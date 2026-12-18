const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const line=(d,c,w=1)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
const disk=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const fill=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>';
const ring=(x,y,r,c,w)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" stroke-width="'+w+'" fill="none"/>';
const blue='#153cc3',gold='#ffb927',navy='#11245c',cream='#fff9e7';
const peak=(x,m,s)=>Math.exp(-(((x-m)/s)**2));
document.querySelector('#landscape').innerHTML=disk(507,124,86,gold)+
repeat(65,i=>{
 let d='';
 for(let x=0;x<760;x+=4){
 const t=i/64, y=332+58*t-(1-t)*(67*peak(x,237,115)+198*peak(x,405,123)+125*peak(x,712,160))-t*(80*peak(x,288,126)+187*peak(x,655,127))+12*Math.sin(x*.023+t*5);
 d+=(x?'L':'M')+x+' '+y.toFixed(1);
 }
 return line(d,blue,1.55)
});
const palette=[
 ['#ffcb57','#bd400d','#fff5cb'],['#b9b5fb','#302491','#f5eaff'],['#8fdacc','#005962','#e6ffdb'],
 ['#ffa48f','#8e2630','#fff8d9'],['#aad2ff','#183ca1',cream],['#eac0da','#73245d','#fff3e7'],
 ['#b6d4ac','#164d46',cream],['#ffcf73','#8d3919',cream],['#bbbaf2','#372a77',cream],['#91d4ee','#124a74',cream]];
function cover(i){
 const [bg,c,l]=palette[i], dots='url(#dots'+i+')';
 const sun=(x,y,r)=>repeat(38,j=>line('M'+x+' '+y+'l'+(r*Math.cos(j*.16535))+' '+(r*Math.sin(j*.16535)),c,1));
 const star=(x,y,r)=>fill('M'+x+' '+(y-r)+'q0 '+r+' '+r+' '+r+'q-'+r+' 0 -'+r+' '+r+'q0 -'+r+' -'+r+' -'+r+'q'+r+' 0 '+r+' -'+r,l);
 const art=[
 ()=>disk(132,111,93,dots)+repeat(9,k=>ring(158,108,47+k*2.6,c,1.55))+repeat(9,k=>ring(243,108,47+k*2.6,l,1.9))+star(274,52,26)+star(106,138,16),
 ()=>fill('M78 89a85 60 0 1 1 58 56l-44 25 13-37Q78 118 78 89',c)+fill('M320 123a79 54 0 1 0-55 51l40 21-12-31Q320 150 320 123',l)+disk(244,122,50,dots)+repeat(3,k=>disk(213+k*30,123,7,c))+repeat(3,k=>line('M117 '+(69+14*k)+'h'+(56-8*k),bg,4)),
 ()=>repeat(16,k=>line('M-20 '+(104+k*8)+'q55 -21 110 0t110 0t110 0t110 0',c,1.7))+fill('M200 21C187 50 146 91 146 121a54 54 0 1 0 108 0C254 91 213 50 200 21',l)+fill('M200 21V175a54 54 0 0 0 54-54C254 91 213 50 200 21',dots)+star(277,65,22),
 ()=>disk(234,101,85,l)+fill('M84 81L200 25 316 81Z M90 88h220v9H90z M85 170h230v10H85z M70 185h260v7H70z',c)+repeat(6,k=>fill('M'+(103+k*35)+' 101h18v65h-18z',c))+disk(200,62,11,bg),
 ()=>sun(200,105,99)+fill('M60 105Q200 -33 340 105Q200 243 60 105',l)+disk(200,105,60,c)+repeat(12,k=>ring(200,105,29+k*2.5,bg,1))+disk(219,82,12,l),
 ()=>disk(229,113,80,dots)+'<text x="85" y="219" font-size="275" font-family="Georgia" fill="'+c+'">“</text><text x="207" y="252" font-size="275" font-family="Georgia" fill="'+l+'">”</text>',
 ()=>disk(200,107,85,dots)+line('M200 30V176M141 178H259M84 91L316 49',c,8)+disk(200,70,11,l)+repeat(2,k=>'<g transform="translate('+(113+k*174)+' '+(87-32*k)+')">'+line('M-46 66L0 0 46 66',c,2)+fill('M-48 66a48 35 0 0 0 96 0',c)+'</g>'),
 ()=>repeat(9,k=>line('M0 '+(25+k*20)+'H400',c,1))+disk(206,103,92,l)+'<text x="109" y="157" fill="'+c+'" font-family="Georgia" font-size="146">Aa</text>',
 ()=>repeat(4,k=>repeat(3+4*k,j=>'<ellipse cx="'+(101+k*67)+'" cy="'+(169-8*j)+'" rx="36" ry="12" fill="'+c+'" stroke="'+l+'" stroke-width="1.4"/>'))+star(138,51,31),
 ()=>repeat(23,k=>line('M'+(59+k*13)+' 0L'+(183+k*1.55)+' 143v67',c,1.7))+repeat(30,k=>disk(80+(k*83)%242,10+(k*37)%85,5,l))
 ][i]();
 return '<svg viewBox="0 0 400 210" aria-hidden="true" style="background:'+bg+'"><defs><pattern id="dots'+i+'" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="'+c+'"/></pattern></defs>'+art+'</svg>'
}
