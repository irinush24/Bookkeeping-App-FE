import { Box, Divider, Typography } from "@mui/material";

interface Props {
	eyebrow?: string;
	title: string;
}

export default function SectionHeader({ eyebrow, title }: Props) {
	return (
		<Box sx={{ textAlign: "center", mb: 6 }}>
			{eyebrow && <Typography variant="subtitle1">{eyebrow}</Typography>}
			<Divider sx={{ "&::before, &::after": { borderColor: "#D6D1C4" } }}>
				<Typography variant="h4" component="h2" sx={{ px: 2 }}>
					{title}
				</Typography>
			</Divider>
		</Box>
	);
}
