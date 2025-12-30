"use client"
import React, { useState } from 'react'
import axios from 'axios'
import ImageSelection from './_components/ImageSelection'
import RoomType from './RoomType'
import DesignType from './DesignType'
import AdditionalReq from './_components/AdditionalReq'
import { Button } from '@/components/ui/button'
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage'
import { storage } from '@/config/firebaseConfig'
import { useUser } from '@clerk/nextjs'
import CustomLoading from './_components/CustomLoading'
import AiOutputDialog from '../_components/AiOutputDialog'


function CreateNew() {

  const {user}=useUser();
  const [formData,setFormData]=useState([]);
  const [loading,setLoading]=useState(false);
  const [aiOutputImage,setAiOutputImage]=useState()
  //const [OutputResult,setOutputResult]=useState();
  const [openOutputDialog,setOpenOutputDialog]=useState(false);
  const [orgImage,setOrgImage]=useState();
  const onHandleInputChange=(value,fieldName)=>{
    setFormData(prev=>({
      ...prev,
      [fieldName]:value
    }))

    console.log(formData);
  }

  const GenerateAiImage=async()=>{
    setLoading(true);
    try {
      const rawImageUrl=await SaveRawImageToFirebase();
      const result=await axios.post('/api/redesign-room',{
        imageUrl:rawImageUrl,
        roomType:formData?.roomType,
        designType:formData?.designType,
        additionalReq:formData?.additionalReq,
        userEmail:user?.primaryEmailAddress?.emailAddress
      });
      console.log(result.data);
      if (result.data.result) {
        setAiOutputImage(result.data.result);// Output Image Url
        setOpenOutputDialog(true);
      }
    } catch (error) {
      console.error('Error generating AI image:', error);
    } finally {
      setLoading(false);
    }
  }

  const SaveRawImageToFirebase=async()=>{
    //Save Raw File Image to Firebase
    const fileName=Date.now()+"_raw.png";
    const imageRef=ref(storage,'room-redesign/'+fileName);

    await uploadBytes(imageRef,formData.image).then(resp=>{
      console.log('File Uploaded...')
    })

    //Uploaded File Image URL
    const downloadUrl=await getDownloadURL(imageRef);
    console.log(downloadUrl);
    setOrgImage(downloadUrl);
    return downloadUrl;

  }

  return (
    <div>
      <h2 className='font-bold text-4xl text-purple-800 text-center'>Experience the Magic of AI Remodelling</h2>
      <p className='text-center text-gray-500'>Transform any room with a click. Select a space, choose a style and watch as AI instantly reimagines your environment.</p>

      <div className='grid grid-cols-1 md:grid-cols-2 mt-10 gap-10'>
        {/* Image Selection */}
        <ImageSelection selectedImage={(value)=>onHandleInputChange(value,'image')}/>
        {/* Form Input Section */}
        <div>
          {/* Room type */}
          <RoomType selectedRoomType={(value)=>onHandleInputChange(value,'roomType')}/>
          {/* Design type */}
          <DesignType selectedDesignType={(value)=>onHandleInputChange(value,'designType')}/>
          {/* Additional Requirement TextArea(Optional) */}
          <AdditionalReq additionalRequirementInput={(value)=>onHandleInputChange(value,'additionalReq')}/>
          {/* Button To Generate Image */}
          <Button className="w-full mt-5" onClick={GenerateAiImage}>Generate</Button>
          <p className='text-sm text-gray-400 mb-52'>NOTE: 1 credit will use to redesign your room</p>
        </div>
      </div>
      <CustomLoading loading={loading}/>
      <AiOutputDialog openDialog={openOutputDialog} 
      closeDialog={()=>setOpenOutputDialog(false)} 
      orgImage={orgImage}
      aiImage={aiOutputImage}
      />
    </div>
  )
}

export default CreateNew