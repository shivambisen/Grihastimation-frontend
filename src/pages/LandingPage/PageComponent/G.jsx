import React, { useState, useEffect } from 'react'
import G from '../../../assets/GG.png'
import { usetempCostingStore } from '../../../store/usetempCostingStore'

const G_0 = () => {
  const [distributionData, setDistributionData] = useState({})
  
  // Subscribe to store changes
  useEffect(() => {
    const unsubscribe = usetempCostingStore.subscribe(
      state => {
        setDistributionData(state.costing.Distribution)
      }
    )
    
    // Initial data
    setDistributionData(usetempCostingStore.getState().costing.Distribution)
    
    // Cleanup subscription
    return () => unsubscribe()
  }, [])

  return (
    <div className='distribution-container_G'>
      <div className="distribution-left_G">
        <p>Cost of Brick Work from Plinth to Roof : {distributionData.BrickWork?.toLocaleString('en-IN')+' INR'}</p>
        <p>Cost of Door and Windows : {distributionData.Door_Window?.toLocaleString('en-IN')+' INR'} </p>    
        <p className='Fault_0'>Cost of Foundaion and Plinth : {distributionData.Foundation_plinth?.toLocaleString('en-IN')+' INR'}</p>
      </div>
      <div className="distribution-mid_G">
        <img src={G} alt="" />
      </div>
      <div className="distribution-right_G">
        <p>Cost of RCC Roofing and Terracing : {distributionData.Roofing?.toLocaleString('en-IN')+" INR"} </p>
        <p>Cost of RCC except Roofing : {distributionData.RCC?.toLocaleString('en-IN')+' INR'}</p>
        <p>Cost of Plastering and Finishing : {distributionData.Plastering?.toLocaleString('en-IN')+' INR'}</p>
        <p>Cost of Flooring : {distributionData.Flooring?.toLocaleString('en-IN')+' INR'}</p>
      </div>
    </div>
  )
}

export default G_0