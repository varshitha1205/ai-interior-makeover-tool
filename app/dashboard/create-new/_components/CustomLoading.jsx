import React from "react";
import Image from "next/image"; 
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

function CustomLoading({loading}) {
  return (
    <AlertDialog open={loading}>
      <AlertDialogContent>
        <AlertDialogTitle>Loading</AlertDialogTitle>
        <div className='bg-white dark:bg-gray-800 flex flex-col items-center my-10 justify-center'>
            <Image src={'/loading.gif'} alt='loading'
            width={100}
            height={100}/>
            <h2 className='dark:text-white'>Redesigning your room... Do not refresh</h2>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default CustomLoading;
