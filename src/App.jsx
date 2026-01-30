import { Button, Form, Input, message } from 'antd'
import { Save } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useContent } from './zustand/useContent'
import { debounce, set } from 'lodash'
import { useForm } from 'antd/es/form/Form'

export default function App() {

  const [saving ,setSaving] = useState(false)
  const {content, setContent} = useContent()
  const [form] = useForm()

  useEffect(()=>{
   form.setFieldsValue({content})
  },[form])

  const createNote = (values)=>{
    setContent(values.content)
   message.success('saved permanently')
  }

  const autoDraft = debounce((e)=>{
    setContent(e.target.value)
    setSaving(true)
    setTimeout(()=>{setSaving(false)},500)
  },500)

  return (
    <div className='bg-gray-200 min-h-screen'>
      <div className='bg-white rounded-4xl p-12 shadow-lg w-6/12 mx-auto'>
      <h1 className='text-3xl font-bold mb-8'>AutoDraft</h1>
      <Form form={form} onFinish={createNote} >
        <Form.Item
        name="content"
        rules={[{required:true}]}
        onChange={autoDraft}
        >
          <Input.TextArea />
        </Form.Item>
        <Form.Item>
          <Button htmlType='submit' type='primary' danger size="large" icon={<Save className='w-4 h-4' />}>Save</Button>
        </Form.Item>
      </Form>
      {
        saving && 
        <Button loading type='text'>Saving as draft....</Button>
      }
      
      </div>
    </div>
  )
}
