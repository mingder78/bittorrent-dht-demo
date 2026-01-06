import DHT from 'bittorrent-dht'

const dht = new DHT()

// 1. Start listening on a port
dht.listen(20000, () => {
  console.log('DHT node is online!')
})

// 2. Find peers for a specific InfoHash (the "key")
const infoHash = 'e3811b9539cacff680e418124272177c47477157'

dht.lookup(infoHash)

// 3. Handle discovered peers
dht.on('peer', (peer, infoHash, from) => {
  console.log(`Found peer at ${peer.host}:${peer.port} via ${from.address}`)
})
