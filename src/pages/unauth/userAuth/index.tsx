import { useEffect, useState } from 'react'

import PublicHeader from '~/components/header/public'
import Card from '~/components/card'
import FormInput from '~/components/formInput'
import FormSelect from '~/components/formSelect'
import FormPhone from '~/components/formPhone'
import Button from '~/components/button'
import Confirmation from '~/components/confirmation'

import { parseApiError } from '~/lib/api-error'
import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { signInSchema, type TSignInSchema, type TSignInInput } from '~/validators/userAuth'

import { usePublicUserSignIn } from '~/features/publicUser/hook'

const UserAuthPage = () => {
  const [showConfirm, setShowConfirm] = useState<boolean>(false)
  const onPublicUserSignIn = usePublicUserSignIn()

  const methods = useForm<TSignInInput, unknown, TSignInSchema>({
    mode: 'onChange',
    resolver: zodResolver(signInSchema),
    defaultValues: {
      table: '',
      title: '',
      name: '',
      phone: {
        phoneCode: '',
        phoneNumber: ''
      }
    },
  })

  const onSubmit = () => {
    setShowConfirm(true)
  }

  const handleSignIn = () => {
    const data = methods.getValues()
    onPublicUserSignIn.mutate(data)
  }

  useEffect(() => {
    if (onPublicUserSignIn.error) {
      setShowConfirm(false)
      const parsedError = parseApiError(onPublicUserSignIn?.error)
      if (parsedError?.field) {
        for (const item of parsedError?.field?.array) {
          const { field, message } = item
          methods.setError(field as keyof TSignInSchema, { type: 'server', message })
        }
      }
    }
  }, [onPublicUserSignIn.error])

  return (
    <div className="w-full flex flex-col gap-3 md:gap-5">
      <PublicHeader
        title="Formulir Pelanggan"
        subtitle={'Isi data diri pelanggan'}
      />

      <div className="w-full flex-1 min-h-0 flex flex-col gap-3 md:gap-5 overflow-y-auto no-scrollbar pb-10">
        <Card>
          <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(onSubmit)} className="flex w-full flex-col gap-5 p-5">
              <FormInput name="table" label="Nomor Meja" placeholder="E.g: 12" required capitalize />

              <FormSelect
                name="title"
                label="Panggilan"
                required
                options={[
                  { value: 'Kaka', label: 'Kaka' },
                  { value: 'Bapak', label: 'Bapak' },
                  { value: 'Ibu', label: 'Ibu' },
                ]}
              />

              <FormInput name="name" label="Nama" placeholder="E.g: Budi" required />

              <FormPhone
                name="phone"
                label="Nomor Telepon"
                required
                options={[
                  { label: '🇮🇩 +62', value: '+62' },
                  { label: '🇺🇸 +1', value: '+1' },
                  { label: '🇬🇧 +44', value: '+44' },
                  { label: '🇸🇬 +65', value: '+65' },
                  { label: '🇲🇾 +60', value: '+60' },
                  { label: '🇸🇦 +966', value: '+966' },
                  { label: '🇯🇵 +81', value: '+81' },
                  { label: '🇰🇷 +82', value: '+82' },
                  { label: '🇦🇺 +61', value: '+61' },
                ]}
              />

              <div className="w-full flex flex-row gap-1 justify-end">
                <Button isLoading={onPublicUserSignIn?.isPending} type="reset" label={'Reset'} variant="reset" onClick={() => methods.reset()} />
                <Button isLoading={onPublicUserSignIn?.isPending} type="submit" label={'Simpan'} />
              </div>
            </form>
          </FormProvider>
        </Card>
      </div>


      <Confirmation
        open={showConfirm}
        type="question"
        title="Simpan Data"
        message="Apakah anda yakin dengan data yang akan anda simpan?"
        onClose={() => setShowConfirm(false)}
        onConfirm={handleSignIn}
      />
    </div>
  )
}

export default UserAuthPage