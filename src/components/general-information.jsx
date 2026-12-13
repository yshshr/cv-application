import {useState} from 'react'

export function GeneralInformation(){
  const [geneInfo,setGeneInfo] = useState({name:'',email:'',tel:''});
  const [formStatus,setFormStatus]=useState(0);

  const inputHandler=(label)=>{
    return (e)=>{
      const newValue=e.target.value;
      setGeneInfo({...geneInfo,[label]:newValue});
    }
  }

  const saveHandler=(e)=>{
    e.preventDefault();
    const fieldset =e.target.parentElement;
    const inputs=fieldset.querySelectorAll('input');
    let validated=true;
    for(const input of inputs){
      if(!input.checkValidity()){
        input.reportValidity();
        validated=false;
        break;
      }  
    }
    if(validated){
      setFormStatus(1);
    }
  }

  const editHandler=(e)=>{
    e.preventDefault();
    setFormStatus(0);
  }

  if(formStatus===0){
    return (
      <fieldset className='gen-info'>
        <legend>基本信息</legend>
          <Input labelName='姓名' type='text' value={geneInfo.name} inputHandler={inputHandler('name')} />
          <Input labelName='邮箱' type='email' value={geneInfo.email} inputHandler={inputHandler('email')} />
          <Input labelName='电话' type='tel' value={geneInfo.tel} inputHandler={inputHandler('tel')} />
          <button className='save-btn' onClick={saveHandler}>保存</button>
      </fieldset>
    )    
  }else{
    return (
      <fieldset>
        <legend>基本信息</legend>
        <ul>
          <li>姓名: {geneInfo.name}</li>
          <li>邮箱: {geneInfo.email}</li>
          <li>电话: {geneInfo.tel}</li>
        </ul>
        <button className='edit-btn' onClick={editHandler}>编辑</button>
      </fieldset>
    )
  }

}

function Input({labelName,type,value,inputHandler}){
  return (
    <label>
      <span className='required-input'>* </span>{labelName}
        <input type={type} value={value} onChange={inputHandler} required>
  </input>
    </label>
  )
}