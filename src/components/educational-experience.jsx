import {useState} from 'react'

const initEduExps=[{id:crypto.randomUUID(),schoolName:'',titleOfStudy:'',dateOfStudy:''}];

export function EducationalExperience(){
  const [editedEduExpIds,setEditedEduExpIds] =useState([]);
  const [eduExps,setEduExps]=useState(initEduExps); 

  const inputHandler=(eduExpId,label)=>{
    return (e)=>{
      setEduExps(eduExps.map(eduExp=>{
        if(eduExp.id===eduExpId){
          return {...eduExp,[label]:e.target.value}
        }else{
          return eduExp;
        }
      }));
    }
  }

  const addHandler=(e)=>{
    e.preventDefault();
    setEduExps([...eduExps,{id:crypto.randomUUID(),schoolName:'',titleOfStudy:'',dateOfStudy:''}])
  }

  const editHandler=(e)=>{
    e.preventDefault();
    const div=e.target.parentElement;
    const divId=div.dataset.id;
    setEditedEduExpIds(editedEduExpIds.filter(eduExpId=>eduExpId!==divId));
  }

  const saveHandler=(e)=>{
    e.preventDefault();
    const div=e.target.parentElement;
    const inputs=div.querySelectorAll('input');
    let validated=true;
    for(const input of inputs){
      if(!input.checkValidity()){
        input.reportValidity();
        validated=false;
        break;
      }
    }
    if(validated){
      const divId=div.dataset.id;
      setEditedEduExpIds([...editedEduExpIds,divId]);
    }
  }

  const deleteHandler=(e)=>{
    e.preventDefault();
    const div=e.target.parentElement;
    const divId=div.dataset.id;
    const delIndex= eduExps.findIndex((eduExp)=>eduExp.id===divId);
    const newEduExps=[...eduExps];
    newEduExps.splice(delIndex,1);
    setEduExps(newEduExps);
  }

  return (
    <fieldset className='edu-exp'>
      <legend>教育经历</legend>
      <button className='add-btn' onClick={addHandler}>添加</button>
      {eduExps.map(eduExp=>{
        if(editedEduExpIds.includes(eduExp.id)){
          return (
            <div data-id={eduExp.id} key={eduExp.id}>
              <ul>
                <li>学校名称: {eduExp.schoolName}</li>
                <li>专业名称: {eduExp.titleOfStudy}</li>
                <li>就读日期: {eduExp.dateOfStudy}</li>
              </ul>
              <button className='edit-btn' onClick={editHandler}>编辑</button>
            </div>
          )
        }else{
          return (
            <div data-id={eduExp.id} key={eduExp.id}>
              <Input labelName='学校名称' type='text' value={eduExp.schoolName} inputHandler={inputHandler(eduExp.id,'schoolName')} />
              <Input labelName='专业名称' type='text' value={eduExp.titleOfStudy} inputHandler={inputHandler(eduExp.id,'titleOfStudy')} />
              <Input labelName='就读日期' type='date' value={eduExp.dateOfStudy} inputHandler={inputHandler(eduExp.id,'dateOfStudy')} />
              <button className='save-btn' onClick={saveHandler}>保存</button>
              <button className='del-btn' onClick={deleteHandler}>删除</button>
            </div>
          )
        }

      })}
    </fieldset>
  )
}

function Input({labelName,type,value,inputHandler}){
  return (
    <label>
      <span className='required-input'>* </span>
      {labelName}
        <input type={type} value={value} onChange={inputHandler} required>
  </input>
    </label>
  )
}