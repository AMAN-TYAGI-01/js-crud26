document.getElementById('btn1').addEventListener('click',createdata)
function createdata(){
    let data1={
        name:document.getElementById('name').value,
        age:document.getElementById('age').value,
        city:document.getElementById('city').value,
        fees:document.getElementById('fees').value
    }
    let api1='http://localhost:3000/Practice'
    fetch(api1,{
        method:"POST",
        headers:{

            'Content-Type':'application/json'
        },
        body:JSON.stringify(data1)
    })
    .then(res=>{(alert('data insert in your json'))})
}

// table me show karane ke liye 
async function del(id){
    let api=`http://localhost:3000/Practice/${id}`

    fetch(api,{method:"DELETE"}).then(alert("data deleted"))
}

async function mydisplay(){
    let myobj=await fetch('http://localhost:3000/Practice')
    let mydata=await myobj.json()

    let Table=`<table border='2px solid'>
    <tr>
    <th>NAME</th>
    <th>AGE</th>
    <th>CITY</th>
    <th>FEES</th>
    <th>Delete</th>
    </tr>
    `
    mydata.map((key)=>{
       Table+=`<tr>
        <td>${key.name}</td>
        <td>${key.age}</td>
        <td>${key.city}</td>
        <td>${key.fees}</td>
        <td><button onclick="del('${key.id}')">delete</button></td>
        </tr>`
    })
    Table+=`</table>`
    document.getElementById('demo').innerHTML=Table;
}
