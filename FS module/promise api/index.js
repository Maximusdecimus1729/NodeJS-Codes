import * as fs from "fs/promises"; //import everything as fs from fs promises

//creating directory/folder
try {
  await fs.mkdir("D:/Desktop/Modejs");
  console.log("Directory created successfully");
} catch (error) {
  console.log(error); //if no such directory is found
}


// to create folder inside folder as many as you want
try {
  await fs.mkdir("D:/Nodejs/Nodejs1/nodejs2", {recursive: true}); 
  //if you want to create folder inside folder
  console.log("Directory created successfully");
} catch (error) {
  console.log(error); //if no such directory is found
}

//reading the content 
try {
  const files = await fs.readdir("D:\\Desktop\\web development\\NodeJs\\Desktop\node");  
  for (const file of files) {
    console.log(file); //it will print all the files inside the directory
  }
} catch (error) {
  console.log(error); //if no such directory is found
}

//remove folder /directoy{ it will remove the, it must have to be empty}
try{
  await fs.rmdir("D:\Desktop\Modejs");
  console.log("Directory removed successfully");
} catch (error) {
  console.log(error); //if no such directory is found
}


