const test=require('node:test');
const assert=require('node:assert/strict');
const sharp=require('sharp');
const {sanitize,signature,MAX_BYTES}=require('./payment-image.cjs');
test('valid JPEG PNG and WebP are reencoded as PNG',async()=>{
 for(const format of ['jpeg','png','webp']){
 const input=await sharp({create:{width:20,height:20,channels:3,background:'#ffffff'}}).toFormat(format).toBuffer();
 const output=await sanitize(input,'image/'+format);
 assert.equal(signature(output),'png');
 const meta=await sharp(output).metadata();
 assert.equal(meta.width,20);assert.equal(meta.height,20);assert.equal(meta.exif,undefined);
 }
});
test('reject spoofed MIME, corrupt image and oversized input',async()=>{
 const input=await sharp({create:{width:10,height:10,channels:3,background:'#ffffff'}}).png().toBuffer();
 await assert.rejects(sanitize(input,'image/jpeg'));
 await assert.rejects(sanitize(input.subarray(0,8),'image/png'));
 await assert.rejects(sanitize(Buffer.alloc(MAX_BYTES+1),'image/png'));
 await assert.rejects(sanitize(Buffer.from('<svg/>'),'image/svg+xml'));
});
