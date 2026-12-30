import { Button } from 'flowbite-react'

function DefaultButton({label}){
    return(
        <Button className="bg-brand-primary hover:bg-brand-secondary cursor-pointer">{label}</Button>
    )
}

export default DefaultButton;