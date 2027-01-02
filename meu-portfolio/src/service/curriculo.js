import supabase from './supabase';

const NOME_ARQUIVO = 'curriculo-victor-queiroz.pdf';

// Cache: a tabela é consultada uma única vez por carregamento da página.
let cacheCurriculo = null;

/**
 * Busca na tabela `Curriculo` a versão marcada como ativa e devolve
 * o link de download (ou null se não houver currículo publicado).
 */
export function buscarCurriculo() {
    if (!cacheCurriculo) {
        cacheCurriculo = supabase
            .from('Curriculo')
            .select('versao, arquivo_url')
            .eq('ativo', true)
            .order('criado_em', { ascending: false })
            .limit(1)
            .maybeSingle()
            .then(({ data, error }) => {
                if (error) throw error;
                if (!data?.arquivo_url) return null;

                // `?download=` faz o Supabase Storage entregar o arquivo como download,
                // já que o atributo `download` do <a> não funciona entre domínios diferentes.
                const url = new URL(data.arquivo_url);
                url.searchParams.set('download', NOME_ARQUIVO);
                return { versao: data.versao, url: url.toString() };
            })
            .catch((error) => {
                cacheCurriculo = null;
                throw error;
            });
    }
    return cacheCurriculo;
}
