import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import GameForm from '../components/gameForm'
import GameItem from '../components/gameItem'
import { getGames } from '../features/games/gameSlice' // 💡 移除了未使用的 reset 导入

function Dashboard() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const { user } = useSelector((state) => state.auth)
  const { games, isError, message } = useSelector(
    (state) => state.game
  )

  useEffect(() => {
    
    if (!user) {
      navigate('/login')
      return
    }

    if (isError) {
      console.log(message)
    }

    
    dispatch(getGames())

    
  }, [user, navigate, isError, message, dispatch]) 

  return (
    <>
      <section className='heading'>
        <h1>Welcome {user && user.name}</h1>
        <p>Welcome back! Which game would you like to review today?</p>
      </section>

      <GameForm />

      <section className='content'>
        {games && games.length > 0 ? (
          <div className='games'>
            {games.map((game) => (
              <GameItem key={game._id} game={game} />
            ))}
          </div>
        ) : (
          <h3>Your game library is empty! Add your first game above!</h3>
        )}
      </section>
    </>
  )
}

export default Dashboard