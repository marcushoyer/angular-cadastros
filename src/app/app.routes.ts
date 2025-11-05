import { Routes } from '@angular/router';
import { PessoaListComponent } from './components/pessoa-list/pessoa-list.component';
import { PessoaFormComponent } from './components/pessoa-form/pessoa-form.component';

const routes: Routes = [ // Removido o 'export' daqui
    // Rota principal: redireciona a raiz para a lista de pessoas
    { path: '', redirectTo: '/pessoas', pathMatch: 'full' },

    // Rota para a listagem de pessoas
    { path: 'pessoas', component: PessoaListComponent },

    // Rota para cadastrar uma nova pessoa
    { path: 'pessoas/nova', component: PessoaFormComponent },

    // Rota para editar uma pessoa existente (o ':id' é o parâmetro de rota)
    { path: 'pessoas/editar/:id', component: PessoaFormComponent },

    // Rota curinga para qualquer URL não mapeada (opcional)
    { path: '**', redirectTo: '/pessoas' }
];

// O array é exportado como o default do arquivo
export default routes;