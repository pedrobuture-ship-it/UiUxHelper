import { useState } from 'react'
import { Button, ListItem, ListVariant, LoginForm, LoginMainFooterBandItem, LoginPage, type LoginPageProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { attr, example, lines, state, useStateImport } from '../kit'

function Form({ values }: { values: Values }) {
  const [user, setUser] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [failed, setFailed] = useState(false)
  const error = values.error || failed
  return (
    <LoginForm
      noAutoFocus
      showHelperText={!!error}
      helperText={String(values.errorText ?? 'Usuário ou senha incorretos.')}
      usernameLabel="E-mail"
      usernameValue={user}
      onChangeUsername={(_, v) => setUser(v)}
      isValidUsername={!error}
      passwordLabel="Senha"
      passwordValue={password}
      onChangePassword={(_, v) => setPassword(v)}
      isValidPassword={!error}
      isShowPasswordEnabled={values.showPassword as boolean}
      showPasswordAriaLabel="Mostrar a senha"
      hidePasswordAriaLabel="Esconder a senha"
      rememberMeLabel={values.remember ? 'Manter conectado' : undefined}
      isRememberMeChecked={remember}
      onChangeRememberMe={(_, c) => setRemember(c)}
      loginButtonLabel="Entrar"
      onLoginButtonClick={(e) => {
        e.preventDefault()
        setFailed(!user || !password)
      }}
    />
  )
}

function Demo({ values }: { values: Values }) {
  return (
    <NoNavigation className="ptf-full ptf-login">
      <LoginPage
        loginTitle={String(values.loginTitle)}
        loginSubtitle={String(values.loginSubtitle ?? '') || undefined}
        textContent={values.text ? 'Painel de projetos e implantações da sua equipe.' : undefined}
        footerListVariants={ListVariant.inline}
        footerListItems={
          values.footer ? (
            <>
              <ListItem>
                <a href="#termos">Termos de uso</a>
              </ListItem>
              <ListItem>
                <a href="#privacidade">Privacidade</a>
              </ListItem>
            </>
          ) : undefined
        }
        signUpForAccountMessage={
          values.signUp ? (
            <LoginMainFooterBandItem>
              Ainda não tem conta? <a href="#criar">Criar conta</a>
            </LoginMainFooterBandItem>
          ) : undefined
        }
        forgotCredentials={
          values.forgot ? (
            <LoginMainFooterBandItem>
              <Button variant="link" isInline>
                Esqueci minha senha
              </Button>
            </LoginMainFooterBandItem>
          ) : undefined
        }
      >
        <Form values={values} />
      </LoginPage>
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('loginTitle', 'Título', 'Entre na sua conta', { prop: 'loginTitle' }),
    txt('loginSubtitle', 'Subtítulo', 'Use o e-mail de trabalho.', { prop: 'loginSubtitle' }),
    bool('error', 'Erro de entrada', false),
    bool('showPassword', 'Botão de mostrar a senha', true),
    bool('remember', 'Manter conectado', true),
    bool('forgot', 'Recuperar senha', true, { prop: 'forgotCredentials' }),
    bool('signUp', 'Criar conta', true, { prop: 'signUpForAccountMessage' }),
    bool('text', 'Texto de apresentação', true, { prop: 'textContent' }),
    bool('footer', 'Links no rodapé', true, { prop: 'footerListItems' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          A <b>tela de entrada</b> pronta: formulário de usuário e senha, links de apoio e espaço para apresentar o produto.
        </>
      }
      sections={[
        {
          title: 'Mensagem de erro',
          good: { caption: 'Diz que a combinação não confere, sem revelar qual das duas está errada.', node: <div className="ptf-full"><Form values={{ error: true, errorText: 'Usuário ou senha incorretos.' }} /></div> },
          bad: { caption: 'Contar que o e-mail existe e só a senha falhou ajuda quem tenta invadir.', node: <div className="ptf-full"><Form values={{ error: true, errorText: 'O e-mail existe, mas a senha está errada.' }} /></div> },
        },
      ]}
      tips={['Permita mostrar a senha digitada.', 'Deixe o gerenciador de senhas preencher os campos.', 'Rodapé só com links legais e de ajuda.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['LoginPage', 'LoginForm', ...(v.signUp || v.forgot ? ['LoginMainFooterBandItem'] : []), ...(v.footer ? ['ListItem', 'ListVariant'] : [])],
      extraImports: [useStateImport],
      setup: [state('user', "''"), state('password', "''")],
      body: lines(
        '<LoginPage',
        [`  loginTitle=${attr(v.loginTitle)}`, 'loginTitle'],
        !!v.loginSubtitle && [`  loginSubtitle=${attr(v.loginSubtitle)}`, 'loginSubtitle'],
        !!v.text && ['  textContent="Painel de projetos e implantações da sua equipe."', 'text'],
        !!v.footer && ['  footerListVariants={ListVariant.inline}', 'footer'],
        !!v.footer && ['  footerListItems={<ListItem><a href="/termos">Termos de uso</a></ListItem>}', 'footer'],
        !!v.signUp && ['  signUpForAccountMessage={<LoginMainFooterBandItem><a href="/criar">Criar conta</a></LoginMainFooterBandItem>}', 'signUp'],
        !!v.forgot && ['  forgotCredentials={<LoginMainFooterBandItem><a href="/senha">Esqueci minha senha</a></LoginMainFooterBandItem>}', 'forgot'],
        '>',
        '  <LoginForm',
        '    usernameLabel="E-mail"',
        '    usernameValue={user}',
        '    onChangeUsername={(_, v) => setUser(v)}',
        '    passwordLabel="Senha"',
        '    passwordValue={password}',
        '    onChangePassword={(_, v) => setPassword(v)}',
        !!v.error && ['    showHelperText', 'error'],
        !!v.error && '    helperText="Usuário ou senha incorretos."',
        !!v.error && '    isValidUsername={false}',
        !!v.error && '    isValidPassword={false}',
        !!v.showPassword && ['    isShowPasswordEnabled', 'showPassword'],
        !!v.remember && ['    rememberMeLabel="Manter conectado"', 'remember'],
        '    loginButtonLabel="Entrar"',
        '  />',
        '</LoginPage>',
      ),
    }),
  props: propTable<LoginPageProps>()([
    { name: 'loginTitle', type: 'string', default: '—', description: 'Título do cartão (obrigatório).' },
    { name: 'loginSubtitle', type: 'string', default: '—', description: 'Linha abaixo do título.' },
    { name: 'brandImgSrc', type: 'string', default: '—', description: 'Imagem da sua marca no topo.' },
    { name: 'textContent', type: 'string', default: '—', description: 'Texto de apresentação ao lado.' },
    { name: 'footerListItems', type: 'ReactNode', default: '—', description: 'Links do rodapé.' },
    { name: 'signUpForAccountMessage', type: 'ReactNode', default: '—', description: 'Convite para criar conta.' },
    { name: 'forgotCredentials', type: 'ReactNode', default: '—', description: 'Atalho de recuperação.' },
    { name: 'socialMediaLoginContent', type: 'ReactNode', default: '—', description: 'Entrada por outros serviços.' },
    { name: 'headerUtilities', type: 'ReactNode', default: '—', description: 'Itens no topo do cartão, como o seletor de idioma.' },
  ]),
}

export default doc
