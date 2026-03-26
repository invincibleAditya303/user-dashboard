import styled from "styled-components";

export const UserListBgContainer = styled.div`
    width: 100vw;
    height: 100vh;
`

export const FilterContainer = styled.div`
    width: 90%;
    height: 5vh;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 10px;
    margin-left: 5px;
`

export const SortingContainer = styled.div`
    display: flex;
    align-items: center;
`

export const SortingLabel = styled.label`
    color: #475569;
    font-size: 20px;
    font-family: "Roboto";
`

export const SortBySelect = styled.select`
    color: #475569;
    background-color: #ffffff;
    font-family: "Roboto";
    font-size: 16px;
    font-weight: 500;
    border: none;
    padding: 12px;
    outline: none;
    cursor: pointer;
`

export const SelectOption = styled.option`
    color: #7e858e;
    font-size: 14px;
    font-family: "Roboto";
`

export const SearchContainer = styled.div`
    min-width: 10vw;
    height: 5vh;
    display: flex;
    align-items: center;
    border-radius: 8px;
    border: 2px #1f1f1f solid;
`

export const SearchInput = styled.input`
    height: 100%;
    background-color: transparent;
    color: #7e858e;
    font-size: 16px;
    font-family: "Roboto";
    padding-left: 5px;
    border: none;
    outline: none;
`

export const IconContainer = styled.button`
    height: 100%;
    background-color: #1f1f1f;
    display: flex;
    justify-content: center;
    align-items: center;
    border: none;
    outline: none;
    cursor: pointer;
`

export const UserListContainer = styled.div`
    width: 100vw;
    height: 80vh;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    border-radius: 4px;
    margin-top: 1vw;
`

export const UserListHeader = styled.div`
    width: 100%;
    height: 7vh;
    background-color: #777777;
    color: #333333;
    padding: 12px;
    font-weight: bold;
`

export const UserLinkContainer = styled.div`
    display: contents;
    cursor: pointer;
`

export const UserListCell = styled.div`
    width: 100%;
    height: 5vh;
    color: #1b354eff;
    font-size: 16px;
    font-family: "Roboto";
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    padding: 12px;
    margin: 0px;
    border-bottom: 1px #D1D4D8 solid;

    @media (width: 776px) {
        font-size: 12px;
    }
`