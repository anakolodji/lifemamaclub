import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import type { ReactNode } from "react";

import { ROUTE_TRANSITION } from "@/components/club/route-transition";
import { eyebrow, fullOnMobile, grid12, wrap } from "@/components/club/styles";
import { BrandLogo } from "@/components/shared/brand-logo";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/cn";

// Keep this text in step with what the site really does: the fields of both forms, the providers
// that handle the data and any cookie or analytics tool. Change UPDATED_AT with every revision.

export const metadata: Metadata = {
  title: "Política de Privacidade — Life Mama Club",
  description:
    "Quais dados pessoais o site do Life Mama Club coleta, para que são usados e como exercer seus direitos pela LGPD.",
};

const UPDATED_AT = "18 de dezembro de 2026";
const APP_POLICY_URL = "https://lifemama.app/pt-br/privacy-policy.html";
const ANPD_URL = "https://www.gov.br/anpd/pt-br/canais_atendimento/cidadao-titular-de-dados";

const CONTROLLER = {
  name: "Welaborate Ltda",
  cnpj: "65.064.907/0001-60",
  address:
    "R. São Paulo, 3366, Edif. Centro de Inovação, Itoupava Seca, Blumenau/SC, CEP 89.030-000",
  email: "contato@lifemama.app",
};
const DPO = {
  name: "Filipe de Azevedo Alves de Abreu Kolodji",
  email: "filipe.abreu@lifemama.app",
};

const linkClass = "font-semibold text-argila-500 underline underline-offset-4";
const listClass = "flex flex-col gap-2.5 pl-5";
const subheadingClass = "mt-3 text-[17px] leading-[1.4] font-semibold text-cafe-900";
const backLinkSpanClass =
  "border-b border-transparent pb-[3px] transition-[border-color] duration-350 ease-[ease] group-hover:border-current";

function Mail({ address }: { address: string }) {
  return (
    <a href={`mailto:${address}`} className={cn(linkClass, "break-words")}>
      {address}
    </a>
  );
}

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className={linkClass}>
      {children}
    </a>
  );
}

/** Rows of a term and its explanation, side by side on large screens. */
function Definitions({ items }: { items: Array<{ term: string; description: ReactNode }> }) {
  return (
    <dl className="m-0 border-t border-cafe-900/15">
      {items.map(({ term, description }) => (
        <div
          key={term}
          className="grid grid-cols-[200px_1fr] gap-x-8 gap-y-1.5 border-b border-cafe-900/15 py-5 lte900:grid-cols-1"
        >
          <dt className="font-semibold">{term}</dt>
          <dd className="m-0 flex flex-col gap-1.5">{description}</dd>
        </div>
      ))}
    </dl>
  );
}

function LegalBasis({ children }: { children: ReactNode }) {
  return (
    <span className="text-[14px] leading-[1.5] font-medium text-cafe-600">
      Base legal: {children}
    </span>
  );
}

const SECTIONS: Array<{ id: string; title: string; body: ReactNode }> = [
  {
    id: "abrangencia",
    title: "Onde esta política se aplica",
    body: (
      <>
        <p>
          Esta política vale para o site do Life Mama Club (club.lifemama.app), incluindo os
          formulários de candidatura ao Club e de candidatura de marcas parceiras.
        </p>
        <p>
          O aplicativo Life Mama e o site lifemama.app têm uma{" "}
          <External href={APP_POLICY_URL}>política de privacidade própria</External>.
        </p>
      </>
    ),
  },
  {
    id: "responsavel",
    title: "Quem é responsável pelos seus dados",
    body: (
      <>
        <p>
          A controladora, empresa que decide como e por que seus dados são tratados, é a{" "}
          {CONTROLLER.name}, responsável pela Life Mama. O encarregado é a pessoa que atende você e
          a Agência Nacional de Proteção de Dados (ANPD) sobre esse assunto.
        </p>
        <Definitions
          items={[
            {
              term: "Controladora",
              description: (
                <>
                  <span>{CONTROLLER.name}</span>
                  <span>CNPJ {CONTROLLER.cnpj}</span>
                  <span>{CONTROLLER.address}</span>
                  <span>
                    <Mail address={CONTROLLER.email} />
                  </span>
                </>
              ),
            },
            {
              term: "Encarregado pelos dados pessoais (DPO)",
              description: (
                <>
                  <span>{DPO.name}</span>
                  <span>
                    <Mail address={DPO.email} />
                  </span>
                </>
              ),
            },
          ]}
        />
      </>
    ),
  },
  {
    id: "dados-coletados",
    title: "Quais dados coletamos",
    body: (
      <>
        <h3 className={subheadingClass}>Na candidatura ao Club</h3>
        <ul className={listClass}>
          <li>Nome completo, e-mail, WhatsApp, cidade e estado.</li>
          <li>Área de atuação profissional.</li>
          <li>
            Suas respostas sobre o momento atual, as dimensões da vida que gostaria de desenvolver e
            o que despertou seu interesse pelo Club.
          </li>
          <li>
            Se você quiser informar: o que gostaria de compartilhar com a comunidade e como conheceu
            o Club.
          </li>
        </ul>

        <h3 className={subheadingClass}>Na candidatura de marcas parceiras</h3>
        <ul className={listClass}>
          <li>Da empresa: nome, site ou Instagram, segmento, cidade e estado.</li>
          <li>Da pessoa responsável: nome, cargo ou função, e-mail profissional e WhatsApp.</li>
          <li>Da proposta: tipos de colaboração e objetivo da parceria.</li>
          <li>
            Se você quiser informar: o que a marca gostaria de oferecer, período ou evento de
            interesse, recursos previstos e como conheceu o Club.
          </li>
        </ul>

        <h3 className={subheadingClass}>Nos dois formulários</h3>
        <p>
          Registramos a data e a hora do envio, o seu consentimento e a sua escolha sobre receber
          comunicações.
        </p>

        <h3 className={subheadingClass}>Durante a navegação</h3>
        <p>
          O provedor de hospedagem registra dados técnicos de acesso, como endereço IP, data e hora,
          página visitada e tipo de navegador.
        </p>

        <div className="mt-3 border-l-[3px] border-argila-500 bg-argila-500/8 px-5 py-4">
          <p>
            Não pedimos dados sensíveis, como informações sobre saúde, religião ou opinião política.
            Pedimos que você não os inclua nos campos de texto livre, nem dados de outras pessoas,
            como filhos e familiares. Se isso acontecer, você pode solicitar a exclusão.
          </p>
        </div>
      </>
    ),
  },
  {
    id: "finalidades",
    title: "Para que usamos seus dados",
    body: (
      <>
        <Definitions
          items={[
            {
              term: "Avaliar sua candidatura ao Club",
              description: (
                <>
                  <span>
                    Analisar suas respostas e falar com você, por e-mail ou WhatsApp, sobre a
                    candidatura e os próximos passos.
                  </span>
                  <LegalBasis>consentimento (art. 7º, I, da LGPD).</LegalBasis>
                </>
              ),
            },
            {
              term: "Avaliar a proposta da sua marca",
              description: (
                <>
                  <span>
                    Analisar a proposta e entrar em contato com a pessoa responsável sobre ela.
                  </span>
                  <LegalBasis>consentimento (art. 7º, I).</LegalBasis>
                </>
              ),
            },
            {
              term: "Dar andamento a um convite ou parceria",
              description: (
                <>
                  <span>
                    Preparar e cumprir o que for combinado, se você for convidada para o Club ou se
                    a parceria avançar.
                  </span>
                  <LegalBasis>
                    execução de contrato e de procedimentos preliminares (art. 7º, V).
                  </LegalBasis>
                </>
              ),
            },
            {
              term: "Enviar novidades",
              description: (
                <>
                  <span>
                    Enviar comunicações sobre experiências, novidades e oportunidades de parceria,
                    somente se você marcar essa opção no formulário.
                  </span>
                  <LegalBasis>
                    consentimento, separado e opcional (art. 7º, I). Ele não influencia a avaliação.
                  </LegalBasis>
                </>
              ),
            },
            {
              term: "Proteger o site",
              description: (
                <>
                  <span>Manter o site funcionando e evitar spam, fraudes e acessos indevidos.</span>
                  <LegalBasis>legítimo interesse (art. 7º, IX).</LegalBasis>
                </>
              ),
            },
            {
              term: "Cumprir a lei e defender direitos",
              description: (
                <>
                  <span>
                    Atender a obrigações legais e a ordens de autoridades, e exercer direitos em
                    processos.
                  </span>
                  <LegalBasis>
                    obrigação legal e exercício regular de direitos (art. 7º, II e VI).
                  </LegalBasis>
                </>
              ),
            },
          ]}
        />
        <p>
          Os campos obrigatórios e o consentimento para a avaliação são condição para enviar o
          formulário: sem eles, não conseguimos analisar a candidatura nem responder a você.
        </p>
        <p>
          As candidaturas são analisadas por pessoas da nossa equipe. Não tomamos decisões
          exclusivamente automatizadas com os seus dados.
        </p>
      </>
    ),
  },
  {
    id: "compartilhamento",
    title: "Com quem compartilhamos",
    body: (
      <>
        <p>
          Não vendemos seus dados pessoais. Eles são acessados por pessoas autorizadas da equipe
          Life Mama e por fornecedores que os tratam em nosso nome, para as finalidades desta
          política:
        </p>
        <Definitions
          items={[
            {
              term: "Vercel",
              description: "Hospeda o site e recebe o envio dos formulários.",
            },
            {
              term: "Convex",
              description: "Banco de dados em que as candidaturas e propostas ficam guardadas.",
            },
            {
              term: "Resend",
              description: "Envia e-mails da Life Mama, como as mensagens para marcas parceiras.",
            },
            {
              term: "E-mail e WhatsApp",
              description: "Canais que usamos para conversar com você.",
            },
          ]}
        />
        <p>
          Também podemos compartilhar dados com autoridades públicas, quando houver obrigação legal
          ou ordem judicial.
        </p>
      </>
    ),
  },
  {
    id: "transferencia-internacional",
    title: "Transferência internacional de dados",
    body: (
      <>
        <p>
          A Vercel, a Convex e a Resend tratam dados nos Estados Unidos. Por isso, o que você envia
          pelos formulários é transferido para fora do Brasil, por meio eletrônico, para hospedar o
          site, guardar as candidaturas e enviar e-mails. A transferência dura o mesmo tempo
          indicado em{" "}
          <a href="#retencao" className={linkClass}>
            Por quanto tempo guardamos
          </a>
          .
        </p>
        <p>
          Essa transferência segue o art. 33 da LGPD e se apoia em cláusulas contratuais padrão, que
          obrigam os fornecedores a proteger os dados. Você pode pedir uma cópia das cláusulas ao
          encarregado, preservados os segredos comerciais e industriais.
        </p>
      </>
    ),
  },
  {
    id: "retencao",
    title: "Por quanto tempo guardamos",
    body: (
      <>
        <Definitions
          items={[
            {
              term: "Candidaturas e propostas",
              description:
                "Enquanto forem necessárias para a avaliação e para o contato sobre ela. Se houver convite ou parceria, enquanto durar essa relação.",
            },
            {
              term: "Envio de novidades",
              description: "Até você cancelar o recebimento.",
            },
            {
              term: "Dados técnicos de acesso",
              description:
                "Pelo tempo necessário para proteger o site e cumprir o dever legal de guarda de registros (art. 15 do Marco Civil da Internet, Lei nº 12.965/2014).",
            },
          ]}
        />
        <p>
          Depois disso, os dados são eliminados, exceto quando a lei permite ou exige que sejam
          mantidos (art. 16 da LGPD). Você não precisa esperar: pode pedir a exclusão a qualquer
          momento.
        </p>
      </>
    ),
  },
  {
    id: "seguranca",
    title: "Como protegemos seus dados",
    body: (
      <>
        <p>
          O envio dos formulários usa conexão criptografada, e só pessoas autorizadas da equipe, com
          login próprio, acessam as candidaturas. Nossos registros de erro não guardam o conteúdo do
          que você enviou.
        </p>
        <p>
          Nenhum sistema é totalmente imune a falhas. Se ocorrer um incidente que possa causar risco
          ou dano relevante a você, comunicaremos você e a ANPD, como prevê o art. 48 da LGPD.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies e rastreamento",
    body: (
      <p>
        Este site não usa cookies nem ferramentas de publicidade, de análise de audiência ou de
        rastreamento. Se isso mudar, atualizaremos esta política e pediremos o seu consentimento
        quando ele for necessário.
      </p>
    ),
  },
  {
    id: "criancas",
    title: "Crianças e adolescentes",
    body: (
      <p>
        Os formulários são destinados a pessoas com 18 anos ou mais. Não coletamos intencionalmente
        dados de crianças e adolescentes. Se identificarmos esse tipo de informação, ela será
        excluída.
      </p>
    ),
  },
  {
    id: "direitos",
    title: "Seus direitos",
    body: (
      <>
        <p>A LGPD (art. 18) garante que você possa, a qualquer momento:</p>
        <ul className={listClass}>
          <li>confirmar se tratamos seus dados e acessá-los;</li>
          <li>corrigir dados incompletos, inexatos ou desatualizados;</li>
          <li>
            pedir a anonimização, o bloqueio ou a eliminação de dados desnecessários, excessivos ou
            tratados em desacordo com a lei;
          </li>
          <li>pedir a portabilidade dos dados a outro fornecedor;</li>
          <li>pedir a eliminação dos dados tratados com o seu consentimento;</li>
          <li>saber com quais entidades públicas e privadas compartilhamos seus dados;</li>
          <li>saber que pode não dar o consentimento e quais são as consequências disso;</li>
          <li>
            retirar o consentimento, inclusive só para o envio de novidades, sem afetar o que foi
            feito antes;
          </li>
          <li>opor-se a um tratamento feito sem consentimento, se ele descumprir a lei.</li>
        </ul>
        <p>
          Para exercer qualquer um deles, escreva para <Mail address={DPO.email} />. O atendimento é
          gratuito, e podemos pedir informações para confirmar sua identidade. Quando você pedir
          acesso aos dados, enviaremos a declaração completa em até 15 dias.
        </p>
        <p>
          Se você retirar o consentimento durante a avaliação, sua candidatura ou proposta será
          encerrada.
        </p>
        <p>
          Você também pode apresentar uma reclamação à <External href={ANPD_URL}>ANPD</External>.
        </p>
      </>
    ),
  },
  {
    id: "alteracoes",
    title: "Alterações nesta política",
    body: (
      <p>
        Podemos atualizar esta política quando o site, os formulários ou a lei mudarem. A data da
        última atualização aparece no início da página. Se a finalidade do uso de dados que você já
        enviou mudar, avisaremos você antes, e você poderá retirar o consentimento.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <ViewTransition {...ROUTE_TRANSITION}>
      <div className="min-h-screen bg-areia-100 font-sans text-cafe-900">
        <header className="sticky top-0 z-50 border-b border-cafe-900/15 bg-areia-100/94 backdrop-blur-[14px]">
          <div className="mx-auto box-border flex h-[88px] max-w-[1280px] items-center justify-between gap-8 px-16 lte900:h-[76px] lte900:gap-2.5 lte900:px-4">
            <Link
              href="/"
              aria-label="Life Mama Club — voltar ao início"
              className="inline-flex items-baseline gap-5 text-cafe-900 no-underline"
            >
              <BrandLogo onLight className="lte900:w-[112px]" />
            </Link>
            <Link
              href="/"
              className="group inline-flex min-h-11 items-center gap-2 text-[14px] leading-none font-semibold text-cafe-900 no-underline hover:text-cafe-900"
            >
              <span aria-hidden="true" className={backLinkSpanClass}>
                ←
              </span>{" "}
              <span className={backLinkSpanClass}>Voltar ao site</span>
            </Link>
          </div>
        </header>

        <Reveal as="main" initiallyVisible className="px-0 pt-28 pb-32 lte900:py-16">
          <div className={wrap}>
            <div className="max-w-[46em]">
              <p className={cn(eyebrow, "mb-6 text-argila-500")}>Privacidade e dados pessoais</p>
              <h1 className="font-serif text-[56px] leading-[1.04] font-normal tracking-[-.01em] text-cafe-900 lte900:text-[38px]">
                Política de Privacidade
              </h1>
              <p className="mt-8 text-[18px] leading-[1.6]">
                Esta política explica quais dados pessoais o site do Life Mama Club coleta, para que
                eles são usados e como você pode exercer seus direitos, conforme a Lei Geral de
                Proteção de Dados Pessoais (LGPD, Lei nº 13.709/2018).
              </p>
              <p className="mt-5 text-[14px] leading-[1.5] font-medium text-cafe-600">
                Última atualização: {UPDATED_AT}
              </p>
            </div>

            <section
              aria-labelledby="resumo"
              className="mt-14 bg-white px-10 py-9 lte900:mt-10 lte900:px-6 lte900:py-7"
            >
              <h2 id="resumo" className="font-serif text-[26px] leading-[1.2] font-normal">
                Em resumo
              </h2>
              <ul className={cn(listClass, "mt-5 max-w-[46em] text-[16px] leading-[1.6]")}>
                <li>
                  Coletamos o que você preenche nos formulários e dados técnicos de acesso ao site.
                </li>
                <li>
                  Usamos esses dados para avaliar sua candidatura ou proposta e falar com você sobre
                  ela. Novidades, só se você autorizar.
                </li>
                <li>Não vendemos seus dados nem usamos cookies de rastreamento.</li>
                <li>
                  Para acessar, corrigir ou excluir seus dados, ou retirar o consentimento, escreva
                  para <Mail address={DPO.email} />.
                </li>
              </ul>
            </section>

            <div className={cn(grid12, "mt-20 items-start gap-y-12 lte900:mt-12")}>
              <nav
                aria-labelledby="indice"
                className={cn(
                  "sticky top-28 col-[1/span_4] max-h-[calc(100dvh-136px)] overflow-y-auto lte900:static lte900:max-h-none",
                  fullOnMobile,
                )}
              >
                <p id="indice" className={cn(eyebrow, "mb-4 text-oliva-600")}>
                  Nesta página
                </p>
                <ol className="m-0 flex list-none flex-col p-0">
                  {SECTIONS.map(({ id, title }) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        className="inline-block py-1.5 text-[14px] leading-[1.5] font-medium text-cafe-600 no-underline hover:text-cafe-900 hover:underline hover:underline-offset-4 focus-visible:outline-offset-[-2px]"
                      >
                        {title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div
                className={cn(
                  "col-[5/span_8] flex flex-col gap-16 text-[17px] leading-[1.65] lte900:gap-12 lte900:text-[16px]",
                  fullOnMobile,
                )}
              >
                {SECTIONS.map(({ id, title, body }) => (
                  <section key={id} id={id} aria-labelledby={`${id}-titulo`}>
                    <h2
                      id={`${id}-titulo`}
                      className="mb-6 font-serif text-[32px] leading-[1.15] font-normal tracking-[-.005em] lte900:text-[27px]"
                    >
                      {title}
                    </h2>
                    <div className="flex flex-col gap-5">{body}</div>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <footer className="bg-barro-700 px-0 py-10 text-white">
          <div className={wrap}>
            <p className="text-[13px] leading-[1.5] font-medium text-white">
              Life Mama. Tecnologia do cuidado para rotinas mais leves.
            </p>
          </div>
        </footer>
      </div>
    </ViewTransition>
  );
}
