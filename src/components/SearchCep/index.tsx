import { useCeps } from "../../hooks/fetchCeps";
import { z } from 'zod';
import { useForm, type SubmitHandler } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

const registerCepFormSchema = z.object({
    cep: z.string()
    .min(8, 'O cep deve conter 8 números')
    .max(8, 'O cep deve conter 8 números')
    .regex(/^\d+$/, 'Apenas números são permitidos')
})

type registerCepFormData = z.infer<typeof registerCepFormSchema>

const SearchCep = () => {

    const { register, handleSubmit, formState: { errors }, watch } = useForm<registerCepFormData>({
        resolver: zodResolver(registerCepFormSchema)
    })

    const cep = watch('cep') || ''

    const { data, isLoading, error, refetch } = useCeps(cep)

    const onSubmit: SubmitHandler<registerCepFormData> = () => {
        refetch()
    }

    return (
        <div className="border 1p p-10 rounded-md bg-neutral-100">
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
                <p>Digite o número do cep e clique em buscar</p>
                <input 
                    {...register('cep')}
                    className="border p" 
                    type="text" 
                    name="cep" 
                    id="search-cep"
                />
                {errors.cep && <p className="text-red-500 text-sm">{errors.cep.message}</p>}
                <div className="flex w-100% justify-center">
                    <button type="submit" className=" mb-8 cursor-pointer border 1p rounded-md w-20 h-8 bg-green-300 hover: border-black hover:bg-green-400 transition 0.8s" >Buscar</button>
                </div>
            </form>
            
            {isLoading && <p>Carregando...</p>}
            
            {error && <p className="text-red-500 mt-2">{error.message}</p>}
            
            <div>
                {data && (
                    <div>
                        <p>CEP:{data.cep}</p>
                        {data.logradouro && <p>Logradouro:{data.logradouro}</p>}
                        {data.complemento && <p>Complemento:{data.complemento}</p>}
                        {data.bairro && <p>Bairro:{data.bairro}</p>}
                        <p>Localidade:{data.localidade}</p>
                        <p>UF:{data.uf}</p>
                        <p>Estado:{data.estado}</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export { SearchCep }