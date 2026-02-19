import React from 'react'

function FilterSection() {
    return (
        <div>
            <label htmlFor="search">search:</label>
            <input type="text" name='search' id='search' />
            <label htmlFor="olderThanYear">year{">"}</label>
            <input type="number" name='olderThanYear' id='olderThanYear' />
            <label htmlFor="youngerThanYear">year{"<"}</label>
            <input type="number" name='youngerThanYear' id='youngerThanYear' />
            <button>Filter</button>
        </div>
    )
}

export default FilterSection
