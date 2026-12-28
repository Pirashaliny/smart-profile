import worker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
export async function readCV(file){
 const pdf=await import('pdfjs-dist');pdf.GlobalWorkerOptions.workerSrc=worker;
 const doc=await pdf.getDocument({data:await file.arrayBuffer()}).promise;let t='';
 for(let n=1;n<=Math.min(doc.numPages,5);n++){const c=await(await doc.getPage(n)).getTextContent();t+=c.items.map(i=>i.str+(i.hasEOL?'\n':' ')).join('')+'\n'}
 const L=t.split('\n').map(s=>s.trim()).filter(Boolean),g=r=>(t.match(r)||[''])[0];
 const i=L.findIndex(l=>/^[A-Za-z][A-Za-z.' ]{2,40}$/.test(l)&&!/curriculum|resume|profile|contact/i.test(l)),s=L.findIndex(l=>/^skills:?$/i.test(l));
 return {name:L[i],position:i>=0&&!/[@\d]/.test(L[i+1]||'@')?L[i+1]:'',email:g(/[\w.+-]+@[\w-]+(\.[\w-]+)+/),phone:g(/(\+94[\s-]?|\b0)\d{2}[\s-]?\d{3}[\s-]?\d{4}\b/),linkedin:g(/linkedin\.com\/[^\s|,]+/i),skills:s>=0?L.slice(s+1,s+5).join(', '):''}}
