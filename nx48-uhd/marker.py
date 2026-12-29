from pathlib import Path
import hashlib
import worker

# A separate receipt branch survives retries and the video jobs' checkpoints.
worker.lane='markers'
book=worker.Book()
p=Path('NEW-SET-STARTS-HERE-4K.jpg')
assert hashlib.sha256(p.read_bytes()).hexdigest()=='00f0f9b0b4c7bb6bd3206cb896f499a065308b7afd8845e371103c8627e39fed'
destinations=('shutterstock','pond5')
for site in destinations:
    key=site+'/'+p.name
    if book.data.get(key)=='done':
        print('Existing marker receipt',site)
    elif book.data.get(key)=='sending':
        with worker.session(site,worker.credentials(site),book) as (_,stat):
            if stat(p.name)==p.stat().st_size:
                book.data[key]='done'
                book.save()
    else:
        worker.send_one(book,site,p)
if not all(book.data.get(site+'/'+p.name)=='done' for site in destinations):
    raise RuntimeError('Missing marker receipt. Do not start the video jobs.')
print('Both marker transfers confirmed')
