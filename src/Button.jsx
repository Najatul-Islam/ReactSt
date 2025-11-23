

const Button = ({btnTxt,className}) => {
  return (
    <button className={`mr-3.5 px-5 py-4 my-2.5 rounded-[20px] hover:bg-pink-200 ${className}`}>{btnTxt}</button>
  )
}

export default Button
