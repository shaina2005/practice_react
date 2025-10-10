import React from 'react'
import C3 from './C3'

function C2({data}) {
  return (
    <div>
        <div>C2 {data}</div>
        <div> Component 3 :  <C3 data={data}/></div>
    </div>
  )
}

export default C2