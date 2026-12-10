import {Module} from '@nestjs/common';
import {PrismaModule} from "./prisma/prisma.module";
import {AdminModule} from "./admin/admin.module";
import {DeveloperModule} from "./developers/developer.module";
import {ProjectModule} from "./project/project.module";
import {ProjectMediaModule} from "./project-media/project-media.module";
import {StackModule} from "./stack/stack.module";
import {ConfigModule} from "@nestjs/config";
import {GitHubApiModule} from "./git-hub-api/git-hub-api.module";
import {APP_GUARD} from "@nestjs/core";
import {AuthGuard} from "./Guards/AuthGuard";


@Module({
    imports: [
        PrismaModule, AdminModule, DeveloperModule,
        ProjectModule, ProjectMediaModule, StackModule,
        GitHubApiModule,
        ConfigModule.forRoot({isGlobal: true})
    ],
    providers: [
        {
            provide: APP_GUARD,
            useClass: AuthGuard
        }
    ]
})
export class AppModule {
}
