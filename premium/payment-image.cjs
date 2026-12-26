'use strict';
const MAX_BYTES=2*1024*1024;
function signature(b){
 if(b.length>=8&&b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))return 'png';
 if(b.length>=3&&b[0]===255&&b[1]===216&&b[2]===255)return 'jpeg';
 if(b.length>=12&&b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP')return 'webp';
 return null;
}
async function sanitize(bytes,mime,maxBytes=MAX_BYTES){
 if(!Buffer.isBuffer(bytes)||!Number.isInteger(maxBytes)||maxBytes<1||maxBytes>MAX_BYTES||bytes.length>maxBytes)throw Error('Invalid image size');
 const kind=signature(bytes);
 if(!kind||mime!=='image/'+kind)throw Error('Invalid image type');
 const sharp=require('sharp');
 const image=sharp(bytes,{limitInputPixels:4000000,failOn:'warning',animated:false});
 const meta=await image.metadata();
 if(meta.format!==kind||!meta.width||!meta.height||meta.width*meta.height>4000000||(meta.pages||1)>1)throw Error('Invalid image dimensions or format');
 const result=await image.rotate().resize({width:1600,height:1600,fit:'inside',withoutEnlargement:true}).png().toBuffer();
 if(result.length>maxBytes)throw Error('Sanitized image too large');
 return result;
}
module.exports={signature,sanitize,MAX_BYTES};
