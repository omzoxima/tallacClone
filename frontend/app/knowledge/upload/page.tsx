'use client';
import { useState } from 'react';
import axios from 'axios';

export default function KnowledgeUpload() {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const upload = async () => {
    if (!file) return alert('Choose file');
    const fd = new FormData();
    fd.append('file', file);
    fd.append('title', title || file.name);
    fd.append('visibleToRoles', JSON.stringify(['sales_user','territory_manager']));
    await axios.post(`${process.env.NEXT_PUBLIC_API}/knowledge/upload`, fd, { headers: { 'Content-Type': 'multipart/form-data' }});
    alert('Uploaded');
    setFile(null); setTitle('');
  };
  return (
    <div style={{maxWidth:600}}>
      <h2 style={{fontSize:18,fontWeight:600}}>Upload to Knowledge Base</h2>
      <div style={{marginTop:12}}>
        <input placeholder="Title (optional)" value={title} onChange={e=>setTitle(e.target.value)} />
        <div style={{marginTop:8}}>
          <input type="file" onChange={e=>setFile(e.target.files[0])} />
        </div>
        <div style={{marginTop:12}}>
          <button onClick={upload} style={{padding:'8px 12px',background:'#059669',color:'#fff',borderRadius:6}}>Upload</button>
        </div>
      </div>
    </div>
  );
}
