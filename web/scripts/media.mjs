import sharp from 'sharp'
import {copyFile,mkdir,readdir} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const dest='public/media'
await mkdir(dest+'/gallery',{recursive:true})
await copyFile('../assets/logo.png',dest+'/logo.png')
await copyFile('../favicon.ico','app/favicon.ico')
for(const file of await readdir('../public/assets/gallery/optimized/images')){
 await copyFile('../public/assets/gallery/optimized/images/'+file,dest+'/gallery/'+file)
}
const media={camp:'community-health-camp',awareness:'cancer-awareness-session',outreach:'community-outreach-drive',volunteer:'volunteer-registration-desk',care:'donor-post-care-support'}
for(const [name,slug] of Object.entries(media)){
 const image=sharp('../assets/gallery/avinya-'+slug+'-2026.webp')
 for(const width of [480,960,1440]){
 await image.clone().resize({width,withoutEnlargement:true}).webp({quality:83}).toFile(dest+'/'+name+'-'+width+'.webp')
 }
}
