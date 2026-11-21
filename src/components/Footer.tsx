import { Column, IconButton, Row, SmartLink, Text } from "@once-ui-system/core";
import { contact, navigation, person } from "@/resources";
import styles from "./Footer.module.scss";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Column as="footer" fillWidth horizontal="center" paddingX="16" paddingTop="24" paddingBottom="16">
      <Column className={styles.footer} maxWidth="m" fillWidth gap="16">
        <Row className={styles.main} fillWidth gap="24" horizontal="between" vertical="center">
          <Column gap="4">
            <Text variant="heading-strong-m">{person.name}</Text>
            <Text variant="body-default-s" onBackground="neutral-weak">
              AI automation · AI software · AI Integrations
            </Text>
          </Column>
          {/* <Row className={styles.navigation} gap="16" wrap horizontal="center">
            {navigation.map((item) => (
              <SmartLink key={item.href} href={`/${item.href}`}>
                <Text variant="body-default-s">{item.label}</Text>
              </SmartLink>
            ))}
          </Row> */}
          <Row gap="8">
            <IconButton href={`mailto:${contact.email}`} icon="email" tooltip="Email" size="s" variant="ghost" />
            <IconButton href={contact.linkedin} icon="linkedin" tooltip="LinkedIn" size="s" variant="ghost" />
            <IconButton href={contact.github} icon="github" tooltip="GitHub" size="s" variant="ghost" />
            <IconButton href={contact.instagram} icon="instagram" tooltip="Instagram" size="s" variant="ghost" />
          </Row>
        </Row>
        <Row className={styles.legal} fillWidth gap="12" horizontal="between" vertical="center">
          <Text variant="body-default-xs" onBackground="neutral-weak">
            © {currentYear} {person.name}. Original portfolio content reserved.
          </Text>
          <Text variant="body-default-xs" onBackground="neutral-weak">
            Adapted from Magic Portfolio by{" "}
            <SmartLink href="https://once-ui.com/products/magic-portfolio">Once UI</SmartLink>
            {" · "}
            <SmartLink href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</SmartLink>
          </Text>
        </Row>
      </Column>
    </Column>
  );
};
