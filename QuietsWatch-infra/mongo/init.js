db = db.getSiblingDB('quietswatch');

db.createCollection('live_locations');
db.createCollection('ble_mesh_alerts');
db.createCollection('notification_logs');
db.createCollection('yellow_prompt_content');

// TTL index on live_locations — auto-delete after alert ends
db.live_locations.createIndex(
  { "ttl_expires_at": 1 },
  { expireAfterSeconds: 0 }
);

print('Quiet\'s Watch MongoDB collections initialized');
