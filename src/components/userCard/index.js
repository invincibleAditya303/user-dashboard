import { useLocation } from "react-router-dom"
import { UserDetailsBgContainer, UserDetailsHighlight, UserDetailsText } from "./styledComponents";

const UserCard = () => {
    const location = useLocation()
    const user = location.state?.userDetails

    return (
        <UserDetailsBgContainer>
            <UserDetailsText>
                <UserDetailsHighlight>Name: </UserDetailsHighlight>
                {user.name}
            </UserDetailsText>
            <UserDetailsText>
                <UserDetailsHighlight>Company: </UserDetailsHighlight>
                {user.company.name}
            </UserDetailsText>
            <UserDetailsText>
                <UserDetailsHighlight>City: </UserDetailsHighlight>
                {user.address.city}
            </UserDetailsText>
            <UserDetailsText>
                <UserDetailsHighlight>Phone: </UserDetailsHighlight>
                {user.phone}
            </UserDetailsText>
            <UserDetailsText>
                <UserDetailsHighlight>Website: </UserDetailsHighlight>
                {user.website}
            </UserDetailsText>
        </UserDetailsBgContainer>
    )
}

export default UserCard