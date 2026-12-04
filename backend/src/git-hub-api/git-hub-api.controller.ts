import {Controller, Get, Query} from "@nestjs/common";
import {GitHubApiService} from "./git-hub-api.service";
import {ContributionQueryDto} from "./dto/ContributionQueryDto";

@Controller('git-hub-api')
export class GitHubApiController {

    constructor(private readonly gitHubApiService: GitHubApiService) {
    }

    @Get('contribution-calendar')
    getContributionCalendar() {
        return this.gitHubApiService.getContributionCalendar();
    }

    @Get('contribution-history')
    getContributionHistory(@Query() dto: ContributionQueryDto) {
        return this.gitHubApiService.getContributionHistory(dto);
    }

    @Get('last-updated')
    getLastUpdatedAt() {
        return this.gitHubApiService.getLastUpdatedAt();
    }
}