import React from 'react'
import styles from './Header.module.css'

const Header = () => {
  return (
   <div className={styles.header}>
        <h2>this is a header</h2>
          <button className={styles.btn}> click me</button>
      </div>
      
  )
}

export default Header
