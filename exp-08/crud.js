use studentDB

// 1. Insert five student records
db.students.insertMany([
  { name: "Yogesh", age: 21, course: "B.Tech" },
  { name: "Aman", age: 19, course: "B.Tech" },
  { name: "Priya", age: 22, course: "BCA" },
  { name: "Rohan", age: 20, course: "B.Tech" },
  { name: "Sneha", age: 23, course: "MCA" }
])

// 2. Find students older than 20
db.students.find({ age: { $gt: 20 } })

// 3. Update a student's age using $set
db.students.updateOne(
  { name: "Aman" },
  { $set: { age: 21 } }
)

// 4. Delete one student
db.students.deleteOne({ name: "Rohan" })

// 5. Verify remaining records
db.students.find()