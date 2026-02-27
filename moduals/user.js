//implementing Default export in javascript
//A file can have only one default export
//Name can be anything when importing default export

const getUser = () => {
  //defination of getUser function
  return {
    name: "Brijesh Maurya",
    age: 25,
    role: "Software Engineer",


  }
}

export default getUser; //default export of getUser function