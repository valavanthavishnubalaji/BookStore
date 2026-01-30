import { useState } from "react";
export const Books=()=>{
  const [arr,setArr]=useState([
    { id:1,title:"Java Programming",price:499 },
    { id:2,title:"C++ Programming",price:399 },
    { id:3,title:"React Basics",price:299 }
  ])

  const [editId,setEditId] = useState(null);
  const [newTitle,setNewTitle] = useState("");
  const [newPrice,setNewPrice] = useState("");

  const addData = () => {
    setArr([...arr,{id:arr.length+1,title:"New Book",price:499}]);
  }
  const deleteData=(id)=>{
    setArr(arr.filter((item)=>item.id!==id))
  }
  const editData = (item) => {
    setEditId(item.id)
    setNewTitle(item.title)
    setNewPrice(item.price)
  }
  const updateData = () => {
    setArr(arr.map(item =>
      item.id === editId ? {...item, title:newTitle,price:newPrice}:item
    ))
    setEditId(null);
  }

  return (
    <div>
      {arr.map((item) => (
        <div key={item.id}>
          {editId===item.id?(
            <>
              <input value={newTitle} onChange={(e)=>setNewTitle(e.target.value)} />
              <input value={newPrice} onChange={(e) =>setNewPrice(e.target.value)} />
              <button onClick={updateData}>Save</button>
            </>) :(<>
              Title:{item.title}|Price:{item.price}
              <button onClick={()=>deleteData(item.id)}>Delete</button>
              <button onClick={()=>editData(item)}>Edit</button>
              </>
          )}
        </div>
      ))}
   <button onClick={addData}>Add Data</button>
    </div>
  );
};

