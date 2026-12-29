import {build} from 'esbuild'
import fs from 'node:fs'
const js=(await build({entryPoints:['studio.jsx'],write:false,bundle:true,minify:true,legalComments:'inline'})).outputFiles[0].text
fs.mkdirSync('dist',{recursive:true})
fs.writeFileSync('dist/index.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Formplay — Kinetic studio</title><style>'+fs.readFileSync('style.css','utf8')+'</style></head><body style="margin:0"><div id="root"></div><script>'+js+'</script></body></html>')
