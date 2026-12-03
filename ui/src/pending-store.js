const prefix='margin-demo-pending:';
export function savePending(storage,entry){storage.setItem(prefix+entry.hash,JSON.stringify(entry))}
export function removePending(storage,hash){storage.removeItem(prefix+hash)}
export function listPending(storage){const entries=[];for(let i=0;i<storage.length;i++){const key=storage.key(i);if(key?.startsWith(prefix)){const value=storage.getItem(key);if(value)entries.push(JSON.parse(value))}}return entries}
