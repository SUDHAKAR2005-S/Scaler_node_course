//file system

const fs = require('fs')


// // reading a file 

//  let FileContent = fs.readFileSync('f1.txt')

//  console.log('the data of file 1 --> '+FileContent)

// // writing in a file 

//  fs.writeFileSync('f2.txt','this is file f2')

//  console.log('file has been written')

// // appending a file 

//  fs.appendFileSync('f3.txt',' this is updated data')

//  console.log('file has been written')

// // deleting a file 

// fs.unlinkSync('f2.txt')

// console.log('file has been deleted')




//Directories


// create a directory

fs.mkdirSync('My Directory')



//check the content inside the directory

let Folderpath = 'D:\\Ultimate Node js course\\1_node module system\\My Directory'


const FolderContent = fs.readdirSync(Folderpath)

console.log('FolderContent ' , FolderContent)



// Check Wheather a Directory Exists or Not

let Doesexist = fs.existsSync('1_cp.js')

console.log(Doesexist)


//Remove a Directory

fs.rmdirSync('my directory')

console.log('Directory has been Removed')