 let colorList = ["red", "blue", "green", "purple"];
    
   let list = colorList.unshift("yellow");
   document.getElementById("colors").innerHTML = colorList[1];
   colorList.forEach((element) => console.log(element));

      let students ={
        name: "John",
        age: 25,
        grade: 80
      };
      let x = students.name;
      document.getElementById("school").innerHTML = x ;
      students.grade = 50;

      let totalnumbers=0
      function arrNumbers(){
         for(let number of numbers) 
         totalnumbers += number 
        return totalnumbers
      }
         let marks = [20,30,40,50,60];
       let total=  marks.reduce((x,y)=>x+y);
       let average = total/ 5
        document.getElementById("average").innerHTML = average;
      let price = 200;
      let discount = 50;
      let discountedPrice = price - discount ;


      const services = [{
        name: "web development",
        imageurl:" assets/image/pexels-anna-pechuro-131151709-13305201.jpg "
        
      },
      {name : "UI Design",
        imageurl: "assets/image/pexels-anna-pechuro-131151709-13305201.jpg"
      },
      { name : "SEO",
        imageurl: "assets/image/pexels-anna-pechuro-131151709-13305201.jpg"
      },
      
    ]
    
 


 const container = document.getElementById("service");
 services.forEach(service => {
   container.innerHTML += `
       <div class="col-md-3 col-sm-12 my-3">
           <div class="card   h-100 ">
               <img src="${service.imageurl}" class="  h-50 img-fluid container " style="object-fit: cover;" alt="$">
               <div class="carditems container ">
                   <p>
                       <b>Name:</b> "${service.name}"<br>
                        
                   </p>
                   <button id="checker">check</button>
               </div>
           </div> 
       </div>
   
   `;
 

 });
                   


  let loaded = `${service.name}`;
   document.getElementById("checker").addEventListener("click",function(){
     alert("loaded")
   })


