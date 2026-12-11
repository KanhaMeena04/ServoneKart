import React from 'react'
import UserOrderHistoryTable from '../components/UserOrdersHistoryTable.jsx'
import { useParams } from 'react-router-dom'
function UserOrders() {
  const { id, userId: routeUserId } = useParams();
  const userId = routeUserId || id;
  return (
      <div >
		<UserOrderHistoryTable userId={userId}/>
	</div>
  )
}

export default UserOrders