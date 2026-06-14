import React from "react";
import UserCard from "./Components/UserCard";

// App კომპონენტში შექმენით ობიექტების მასივი users (მინიმუმ 3-4 მომხმარებელი).
//თითოეულ ობიექტს უნდა ჰქონდეს: id, name, age, role (მაგ: "Admin", "User"), skills (სტრინგების მასივი) და photo(სურათის ლინკი) asset-ებში შემოიტნაეთ ფოტო ან picsum.photos ლინკი გამოიყენეთ.
// მასივს უნდა გადაუაროთ .map() მეთოდით და თითოეული მომხმარებლისთვის დაარენდეროთ ცალკე კომპონენტი <UserCard />.
// Props-ის გადაცემა:
// <UserCard /> კომპონენტს Props-ით უნდა გადაეცეს მომხმარებლის ყველა მონაცემი.
// კომპონენტის შიგნით სწორად უნდა გამოაჩინოთ სახელი, ასაკი, სურათი და სკილები.
// დინამიური ClassName:
// თუ მომხმარებლის role არის "Admin", ბარათს (CSS-ში) უნდა დაედოს განსხვავებული ფონი (მაგალითად, წითელი ან ოქროსფერი ჩარჩო/ბექგრაუნდი), ხოლო ჩვეულებრივ მომხმარებელზე - სტანდარტული(ფერითქვენ მოიფიქრეთ).

export default function App() {
  let users = [
    {
      id: 1,
      name: "Luka",
      age: 25,
      role: "User",
      skills: ["Active listening", "Public Speaking", "Writing"],
      photo:
        "https://fastly.picsum.photos/id/91/3504/2336.jpg?hmac=tK6z7RReLgUlCuf4flDKeg57o6CUAbgklgLsGL0UowU",
    },
    {
      id: 2,
      name: "Mariami",
      age: 27,
      role: "Admin",
      skills: [
        "Analyzing challenges",
        "Identifying solutions",
        "Thinking critically",
      ],
      photo:
        "https://fastly.picsum.photos/id/344/3843/2591.jpg?hmac=BIRdHLG4FCNaZ4c3LLJ1tUSwpO0xsRyIA4v_gZutC6Q",
    },
    {
      id: 3,
      name: "Irakli",
      age: 20,
      role: "User",
      skills: ["Being resilient", "Adjusting quickly to sudden changes"],
      photo:
        "https://fastly.picsum.photos/id/350/5000/3338.jpg?hmac=Mi1x9fXFZlIsD8MQ3MpQsJmqZhF9vULz9qf6lmNnvUI",
    },
    {
      id: 4,
      name: "Elene",
      age: 22,
      role: "Admin",
      skills: [
        "Organizing timelines",
        "Managing budgets",
        "Directing workflows",
      ],
      photo:
        "https://fastly.picsum.photos/id/360/1925/1280.jpg?hmac=vX9T-qgnqfOUqLnxlsxCZfkKn_wi-9vtPKdbq7H6EgU",
    },
  ];

  return (
    <>
      <div className="mainDiv">
        {users.map((el) => (
          <div key={el.id}>
            <UserCard
              name={el.name}
              age={el.age}
              role={el.role}
              skills={el.skills.join(", ")}
              photo={el.photo}
              changeColor = {el.role === "Admin" ? "changeBgColor" : ""}
            />
          </div>
        ))}
      </div>
    </>
  );
}
