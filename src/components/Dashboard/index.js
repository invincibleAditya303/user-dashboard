import { CiSearch } from "react-icons/ci";
import { useEffect, useState } from "react"
import { FilterContainer, IconContainer, SearchContainer, SearchInput, SelectOption, SortBySelect, SortingContainer, SortingLabel, UserLinkContainer, UserListBgContainer, UserListCell, UserListContainer, UserListHeader } from "./styledComponents"
import { useHistory } from "react-router-dom";

const Dashboard = () => {
    const [usersList, setUsersList] = useState([])
    const [searchInput, setSearchInput] = useState('')
    const [activeSearchValue, setActiveSearchValue] = useState('')
    const [sortBy, setSortBy] = useState('none')

    const onChangeSearchInput = event => setSearchInput(event.target.value)

    const onSelectSortBy = event => setSortBy(event.target.value)

    const onClickSearch = () => setActiveSearchValue(searchInput)

    const history = useHistory()

    useEffect(() => {
        const getUsersList = async () => {
            const apiUrl = 'https://jsonplaceholder.typicode.com/users'
            const response = await fetch(apiUrl)

            const userData = await response.json()
            console.log(userData)

            setUsersList(userData)
        }

        getUsersList()
    }, [])

    const getFilteredUsersList = () => {
        let result = [...usersList]

        if (activeSearchValue) {
            const query = activeSearchValue.toLowerCase()

            result = result.filter(user => 
                user.name.toLowerCase().includes(query) ||
                user.email.toLowerCase().includes(query)
            )
        }

        if (sortBy === 'name') {
            result.sort((a,b) => a.name.localeCompare(b.name))
        } else if (sortBy === 'company') {
            result.sort((a, b) => a.company.name.localeCompare(b.company.name))
        }

        return result
    }

    const filteredUsersList = getFilteredUsersList()

    return (
        <UserListBgContainer>
            <FilterContainer>
                <SortingContainer>
                    <SortingLabel>Sort by</SortingLabel>
                    <SortBySelect value={sortBy} onChange={onSelectSortBy}>
                        <SelectOption value='none'>None</SelectOption>
                        <SelectOption value='company'>Company</SelectOption>
                        <SelectOption value='name'>Name</SelectOption>
                    </SortBySelect>
                </SortingContainer>
                <SearchContainer>
                    <SearchInput type="search" placeholder="Search by name or email" value={searchInput} onChange={onChangeSearchInput} />
                    <IconContainer type="button" onClick={onClickSearch}>
                        <CiSearch color="#ffffff" size={30} />
                    </IconContainer>
                </SearchContainer>
            </FilterContainer>
            <UserListContainer>
                <UserListHeader key="name">Name</UserListHeader>
                <UserListHeader key="email">Email</UserListHeader>
                <UserListHeader key="phone">Phone</UserListHeader>
                <UserListHeader key="company">Company</UserListHeader>
                {filteredUsersList.map(eachUser => 
                        <UserLinkContainer key={eachUser.id} onClick={() => history.push({pathname: `user/${eachUser.id}`, state: {userDetails: eachUser}})} >
                            <UserListCell>{eachUser.name}</UserListCell>
                            <UserListCell>{eachUser.email}</UserListCell>
                            <UserListCell>{eachUser.phone}</UserListCell>
                            <UserListCell>{eachUser.company.name}</UserListCell>
                        </UserLinkContainer>
                    
                )}
            </UserListContainer>
        </UserListBgContainer>
    )
}

export default Dashboard