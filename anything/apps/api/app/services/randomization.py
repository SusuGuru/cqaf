class GroupAssigner:

    def __init__(self):
        self.control_count = 0
        self.cqaf_count = 0


    def assign(self):

        if self.control_count < self.cqaf_count:
            group = "control"

        elif self.cqaf_count < self.control_count:
            group = "cqaf"

        else:
            import random
            group = random.choice(
                [
                    "control",
                    "cqaf"
                ]
            )


        if group == "control":
            self.control_count += 1

        else:
            self.cqaf_count += 1


        return group


assigner = GroupAssigner()