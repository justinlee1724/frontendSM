import { Button, Flex, FormControl, FormLabel, Heading, Input, VStack, HStack, Text} from "@chakra-ui/react"
import { login } from "../api/endpoints"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../contexts/useAuth"

const Login = () => {

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate();
    const { auth_login } = useAuth();

    const handleLogin = () => {
      auth_login(username, password)
    }

    const handleNav = () => {
        navigate('/register')
    }

    return (
        <Flex w='100%' bgGradient="linear(to-b, white, gray.400)" h='calc(100vh - 90px)' justifyContent='center' alignItems='center'>
            <VStack alignItems='start' w='95%' maxW='400px' gap='30px'>
                <Heading>Login</Heading>
                <FormControl>
                    <FormLabel htmlFor='username'>Username</FormLabel>
                    <Input onChange={(e) => setUsername(e.target.value)} bg='white' type='text'/>
                </FormControl>
                <FormControl>
                    <FormLabel htmlFor='password'>Password</FormLabel>
                    <Input onChange={(e) => setPassword(e.target.value)} bg='white' type='password'/>
                </FormControl>
                <VStack>
                    <Button onClick={handleLogin} w='100%' colorScheme='green' fontSize='18px'>Login</Button>
                    <HStack>
                        <Text>Don't have an account?</Text>
                        <Text onClick={handleNav} _hover={{cursor: 'pointer'}}>Sign Up</Text>
                    </HStack>
                    
                </VStack>
            </VStack>
        </Flex>
    )
}

export default Login