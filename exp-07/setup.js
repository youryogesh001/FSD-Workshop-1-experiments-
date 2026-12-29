// Switch to (or create) the studentDB database
use studentDB

// Create the students collection
db.createCollection("students")

// Verify the database and collection exist
show dbs
show collections