export const isTester = name=>['BSTAR2027','BSTAR2028','BSTAR2029'].includes(name);
export function canonical(value){
 if(typeof value!=='string')return null;
 const name=value.trim().toUpperCase();
 return (isTester(name)||/^(?:BSTAR00[1-5]|PLAYER(?!000)[0-9]{3})$/.test(name))?name:null;
}
export function award(){
 // A uniform byte gives exactly 32 possible values per prize.
 const prize=1+(crypto.getRandomValues(new Uint8Array(1))[0] % 8);
 const code='TEST-'+Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[n&31]).join('');
 return {prize,code};
}
export const insert='INSERT INTO bstar_cny_2027 (account,code,prize) VALUES (?,?,?) ON CONFLICT(account) DO NOTHING';
export const lookup='SELECT code,prize FROM bstar_cny_2027 WHERE account=?';
