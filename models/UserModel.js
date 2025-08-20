

const  users = [
       {
      "id": 1,
      "name": "liyana",
      "email": "lavanyanew@example.com",
      "password": "abcdefgh",
      "gender": "Female",
      "age": "30",
      "targetSteps": "6000",
      "totalWeight": "",
      "targetWeight": "70",
      "currentWeight": "80",
      "worklogs": [
        {
          "date": "2025-07-14",
          "exercise": "Running",
          "duration": "67",
          "notes": "no",
          "id": 1
        },
        {
          "date": "2025-07-15",
          "exercise": "Cycling",
          "duration": "67",
          "notes": "nnnn",
          "id": 2
        },
        {
          "date": "2025-07-17",
          "exercise": "Running",
          "duration": "24",
          "notes": "notes",
          "id": 3
        },
        {
          "date": "2025-07-17",
          "exercise": "Swimming",
          "duration": "45",
          "notes": "notes",
          "id": 4
        }
      ],
      "weightlogs": [
        {
          "weight": "45",
          "date": "2025-01-01",
          "notes": "45\n",
          "id": 1
        }
      ],
      "goals": [
        {
          "id": 1,
          "type": "Weight",
          "target": "70",
          "current": "80",
          "status": "In Progress",
          "startDate": "2025-07-04",
          "endDate": "2025-07-31",
          "notes": "jj",
          "createdAt": "2025-07-14T10:45:18.098Z"
        }
      ]
    },
  ]
module.exports = users;