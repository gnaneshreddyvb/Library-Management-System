import React from 'react'
import { useDispatch } from 'react-redux'
import { toggleReadBookPopup } from '../store/slices/popUpSlice';

const ReadBookPopup = ({book}) => {
  const dispatch = useDispatch();
  return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-black bg-opacity-50">
                    <div className="w-11/12 bg-white rounded-lg shadow-lg sm:w-1/2 lg:w-1/3 2xl:w-1/3">
          <div className='flex items-center justify-between px-6 py-4 text-white bg-black rounded-t-lg'>
            <h2 className='text-lg font-bold' >
            View Book Info
            </h2>
             <button className='text-lg font-bold text-white ' onClick={() => dispatch(toggleReadBookPopup())}>
                &times;
              </button>
          </div>

          <div className='p-6'>
          <div className="mb-4">
    <label className="block font-semibold text-gray-700">
        Book Title
    </label>
    <p className="px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg">
        {book && book.title}
    </p>
</div>
<div className="mb-4">
    <label className="block font-semibold text-gray-700">
       Author
    </label>
    <p className="px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg">
        {book && book.author}
    </p>
</div>
<div className="mb-4">
    <label className="block font-semibold text-gray-700">
        Description
    </label>
    <p className="px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg">
        {book && book.description}
    </p>
</div>
          </div>

    <div className='flex justify-end px-6 bg-gray-100 border border-gray-300 rounded-b-lg'>
      <button className='px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300' type='button' onClick={() => dispatch(toggleReadBookPopup())}>Close</button>
    </div>




    </div>
      
    </div>
  )
}

export default ReadBookPopup
