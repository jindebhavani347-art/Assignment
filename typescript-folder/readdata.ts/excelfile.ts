//how to read data from xls
//import fs from 'fs';
 

/*class exportUtill{
    static getdatafromxl(filepath:string,sheetname:string):any[]{
       if(!fs.exitsSync(filepath)){
        throw new Error ("cannnot find file in the path");
       } else{
        const workbook= xlsx.readFile(filepath);
        const sheet=workbook.sheet(sheetname);
       }
       return xlsx.utils.sheet_TO_json(sheet);
    }

let data=exportUtill.getdatafromxl("./some path", "shhet");
data; gives all data;
data[3]; give 3ed row data;
data[3][2];give 3 inside 2
}*/

//to read data form pdf
  
/*class exportUtill{
    static getdatafromxl(filepath:string): Promise<string>{
        if(!fs.exitsSync){
            throw new Error("file not found in path");
        }else{
            retrun (await pdf(fs.readFileSync(filepath)).text;
        }
    }
}
let data = await exportUtill.getdatafromxl("//path");
data.includes("hello");*/