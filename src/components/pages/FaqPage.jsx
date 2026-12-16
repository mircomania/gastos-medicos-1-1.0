import { TitleSEO } from '../utils/TitleSEO';

import styles from '../../styles/modules/faqPage.module.css';

import { getFaqStructuredData } from '../utils/getFaqStructuredData';
import { faqData } from '../utils/faqData';

import { BotonNav } from '../utils/BotonNav';

import { HelmetProvider } from 'react-helmet-async';

const faqStructuredData = getFaqStructuredData(faqData);

const replaceWithJSX = (text, faqId) => {
    const lines = text.split('\n').filter(Boolean);
    const content = [];

    let isList = false;
    const listItems = [];

    lines.forEach((line, idx) => {
        const trimmed = line.trim();

        if (trimmed.startsWith('- ')) {
            isList = true;
            listItems.push(<li key={`${faqId}-li-${idx}`}>{trimmed.replace('- ', '')}</li>);
        } else {
            if (isList) {
                content.push(<ul key={`${faqId}-ul-${idx}`}>{listItems.slice()}</ul>);
                listItems.length = 0;
                isList = false;
            }
            content.push(<p key={`${faqId}-p-${idx}`}>{trimmed}</p>);
        }
    });

    if (isList && listItems.length) {
        content.push(<ul key={`${faqId}-ul-end`}>{listItems}</ul>);
    }

    return content;
};

const FaqPage = () => {
    return (
        <main>
            <TitleSEO
                title="GMM | Preguntas frecuentes"
                description="Resuelve tus dudas sobre el seguro de gastos médicos mayores, sus coberturas y cómo solicitar una cotización."
                canonical="https://gastosmedicosmayores.com.mx/faq"
            />

            <HelmetProvider>
                <script type="application/ld+json">{JSON.stringify(faqStructuredData)}</script>
            </HelmetProvider>

            <section className={styles.sectionContainer}>
                <div className="fade-in">
                    <header className={styles.sectionTitulo}>
                        <h1 className="bold-text">PREGUNTAS FRECUENTES</h1>
                        <h2 className="light-text">Gastos Médicos Mayores</h2>
                    </header>

                    {/* PREGUNTAS */}

                    <div className={styles.sectionContenido}>
                        {faqData.map(({ id, question, answer }) => (
                            <div key={id}>
                                <h3 className="bold-text">{`${id}. ${question}`}</h3>
                                <div className="light-text">{replaceWithJSX(answer, id)}</div>

                                <hr />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="fade-in">
                    <BotonNav dataCta="faq-btn" />
                </div>
            </section>
        </main>
    );
};

export default FaqPage;
