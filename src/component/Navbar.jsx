import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser } from '@fortawesome/free-regular-svg-icons'
import { faSearch } from '@fortawesome/free-solid-svg-icons'
import { useNavigate } from 'react-router-dom'


const Navbar = ({ auth, setAuth }) => {
  const navigate = useNavigate();
  const menuList = [
    '여성',
    'Divided',
    '남성',
    '신생아/유아',
    '아동',
    'H&M Home',
    'Sale',
    '지속가능성'
  ]
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      let keyword = e.target.value

      navigate(`/?q=${keyword}`)
    }
  };

  return (
    <div>
      <div>
        {auth ?
          (
            <div className='login-button' onClick={() => setAuth(false)}>
              <FontAwesomeIcon icon={faUser} />
              <div>로그아웃</div>
            </div>
          )
          :
          (
            <div className='login-button' onClick={() => navigate('/login')}>
              <FontAwesomeIcon icon={faUser} />
              <div>로그인</div>
            </div>
          )
        }
      </div>

      <div className='nav-section'>
        <img
          width={100}
          src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQczE6m0DkX8v68FUdc-QXKvwODThUhO3cUUA&s' />
      </div>

      <div className='menu-area'>

        <ul className='menu-list'>
          {menuList.map((menu, key) => (
            <li key={key}>{menu}</li>
          ))

          }
        </ul>

        <div className='search-area'>
          <FontAwesomeIcon icon={faSearch} />
          <input type='text' onKeyDown={handleKeyDown} />
        </div>
      </div>

    </div>
  )
}

export default Navbar
