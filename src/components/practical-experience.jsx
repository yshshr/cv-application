import { useState } from "react";

export function PracticalExperience(){
  const initPracExps=[{id:crypto.randomUUID(),companyName:'',positionTitle:'',mainResponsibilities:'',dateFromAndUntil:''}];
  const [pracExps,setPracExps]=useState(initPracExps);
  const [editedPracExpIds,setEditedPracExpIds]=useState([]);

  const inputHandler=(pracExpId,label)=>{
    return (e)=>{
      setPracExps(pracExps.map(pracExp=>{
        if(pracExp.id===pracExpId){
          return {...pracExp,[label]:e.target.value};
        }else{
          return pracExp;
        }
      }));
    }
  }

  const dateHandler=(pracExpId)=>{
    return (e)=>{
      const label=e.target.parentElement;   
      const inputs=label.querySelectorAll('input');   
      setPracExps(pracExps.map(pracExp=>{
        if(pracExp.id===pracExpId){
          return {...pracExp,dateFromAndUntil:`${inputs[0].value}~${inputs[1].value}`};
        }else{
          return pracExp;
        }
      }))
    }
  }

  const saveHandler=(e)=>{
    e.preventDefault();
    const div=e.target.parentElement;
    let validated=true;
    const inputs=div.querySelectorAll('input');
    for(const input of inputs){
      if(!input.checkValidity()){
        input.reportValidity();
        validated=false;
        break;
      }
    }
    const textareas=div.querySelectorAll('textarea');
    for (const textarea of textareas) {
      if(!textarea.checkValidity()){
        textarea.reportValidity();
        validated=false;
        break;
      }
      
    }
    if(validated){
      setEditedPracExpIds([...editedPracExpIds,div.dataset.id]);
    }
  }

  const editHandler=(e)=>{
    e.preventDefault();
    const div=e.target.parentElement;
    const divId=div.dataset.id;
    setEditedPracExpIds(editedPracExpIds.filter(pracExpId=>pracExpId!==divId));
  }

  const addHandler=(e)=>{
    e.preventDefault();
    setPracExps([...pracExps,{id:crypto.randomUUID(),companyName:'',positionTitle:'',mainResponsibilities:'',dateFromAndUntil:''}]);
  }

  const deleteHandler=(e)=>{
    e.preventDefault();
    const div=e.target.parentElement;
    const divId=div.dataset.id;
    setPracExps(pracExps.filter(pracExp=>pracExp.id!==divId));
  }

  return (
    <fieldset className='prac-exp'>
      <legend>实践经验</legend>
      <button className='add-btn' onClick={addHandler}>添加</button>
      {pracExps.map(pracExp=>{
        if(editedPracExpIds.includes(pracExp.id)){
          return (
            <div data-id={pracExp.id} key={pracExp.id}>
              <ul >
                <li>公司名称: {pracExp.companyName}</li>
                <li>职位名称: {pracExp.positionTitle}</li>
                <li>主要工作职责: {pracExp.mainResponsibilities}</li>
                <li>工作起止日期: {pracExp.dateFromAndUntil}</li>
              </ul>  
              <button className='edit-btn' onClick={editHandler}>编辑</button>            
            </div>
          )
        }else{
          return (
            <div data-id={pracExp.id} key={pracExp.id}>
              <Input labelName='公司名称' type='text' value={pracExp.companyName} inputHandler={inputHandler(pracExp.id,'companyName')}/>
              <Input labelName='职位名称' type='text' value={pracExp.positionTitle} inputHandler={inputHandler(pracExp.id,'positionTitle')}/>
              <label>
                <span className='required-input'>* </span>
                主要工作职责
                <textarea rows='8' cols='60' onChange={inputHandler(pracExp.id,'mainResponsibilities')} value={pracExp.mainResponsibilities} required></textarea>
              </label>
              <label><span className='required-input'>* </span>工作起止日期
                <DateInput value={pracExp.dateFromAndUntil.split('~')[0]} dateHandler={dateHandler(pracExp.id)} /> ~
                <DateInput value={pracExp.dateFromAndUntil.split('~')[1]} dateHandler={dateHandler(pracExp.id)} />
              </label>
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

function DateInput({value,dateHandler}){
  return <input type='date' value={value} onChange={dateHandler} required />;
}